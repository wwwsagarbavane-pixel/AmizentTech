import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import {
  ALLOWED_LMS_ROLES,
  buildSystemInstruction,
  normalizeAndExpandTokens,
  resolveRoleGroup,
  retrieveKnowledge
} from './knowledgeBase.js';
import { createRateLimiter } from './rateLimiter.js';
import { GeminiFreeTierClient } from './geminiClient.js';
import { ZoelMemoryStore } from './memoryStore.js';
import { ZoelQueryRouter } from './queryRouter.js';
import { chunkDocumentText, extractDocumentText } from './documentProcessor.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = Number(process.env.PORT) || 3001;
const GEMINI_MODEL = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
const GEMINI_MAX_OUTPUT_TOKENS = Number(process.env.GEMINI_MAX_OUTPUT_TOKENS) || 700;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const RATE_LIMIT_PER_MINUTE = Number(process.env.RATE_LIMIT_PER_MINUTE) || 15;
const RATE_LIMIT_PER_DAY = Number(process.env.RATE_LIMIT_PER_DAY) || 100;

const geminiClient = new GeminiFreeTierClient({
  apiKey: process.env.GEMINI_API_KEY,
  model: GEMINI_MODEL,
  maxOutputTokens: GEMINI_MAX_OUTPUT_TOKENS
});

const memoryStore = new ZoelMemoryStore();
const queryRouter = new ZoelQueryRouter();

const app = express();
app.set('trust proxy', 1);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        ALLOWED_ORIGINS.includes(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
        /^https?:\/\/192\.168\.\d+\.\d+(:\d+)?$/.test(origin) ||
        process.env.NODE_ENV !== 'production'
      ) {
        return callback(null, true);
      }
      return callback(new Error('CORS origin not allowed'));
    },
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS']
  })
);

const chatJsonParser = express.json({ limit: '64kb' });
const uploadJsonParser = express.json({ limit: '8mb' });

const rateLimiter = createRateLimiter({
  perMinute: RATE_LIMIT_PER_MINUTE,
  perDay: RATE_LIMIT_PER_DAY
});

function validateUserContext(userContext) {
  if (!userContext || typeof userContext !== 'object') {
    return { status: 401, code: 'AUTH_CONTEXT_REQUIRED', error: 'Authenticated LMS user context is required to use ZOEL AI.' };
  }
  const specificRole = typeof userContext.role === 'string' ? userContext.role.trim() : '';
  const userId = typeof userContext.userId === 'string' ? userContext.userId.trim() : '';
  if (!userId || !ALLOWED_LMS_ROLES.has(specificRole)) {
    return { status: 403, code: 'INVALID_ROLE_CONTEXT', error: 'Your LMS session role could not be authorized for ZOEL AI.' };
  }
  return {
    ok: true,
    userId,
    specificRole,
    roleGroup: resolveRoleGroup(specificRole),
    currentView: typeof userContext.currentView === 'string' ? userContext.currentView.slice(0, 48) : 'overview',
    languagePreference: ['auto', 'en', 'hi', 'hinglish'].includes(userContext.languagePreference)
      ? userContext.languagePreference
      : 'auto',
    userName: typeof userContext.userName === 'string' ? userContext.userName.slice(0, 60) : ''
  };
}

function sanitizeConversation(rawMessages) {
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { error: 'Messages array is required and cannot be empty.' };
  }

  const trimmed = rawMessages.slice(-12);
  const cleaned = [];

  for (const item of trimmed) {
    if (!item || typeof item !== 'object') continue;
    const role = item.role === 'assistant' ? 'assistant' : item.role === 'user' ? 'user' : null;
    const content = typeof item.content === 'string' ? item.content.trim() : '';
    if (!role || !content) continue;
    if (content.length > 2000) {
      return { error: 'Message exceeds the 2,000-character limit.' };
    }
    cleaned.push({ role, content });
  }

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return { error: 'The latest message must be a non-empty user message.' };
  }

  return { messages: cleaned };
}

app.get('/api/zoel/health', (_req, res) => {
  const configured = geminiClient.isConfigured();
  const quotaExhausted = geminiClient.isQuotaExhausted();

  res.json({
    ok: configured && !quotaExhausted,
    status: !configured ? 'unconfigured' : quotaExhausted ? 'quota_exhausted' : 'online',
    service: 'ZOEL AI Hybrid Self-Learning Engine',
    model: GEMINI_MODEL,
    freeTierOnly: true,
    quotaExhausted,
    metrics: queryRouter.getMetricsSnapshot()
  });
});

app.get('/api/zoel/metrics', (_req, res) => {
  res.json({
    ok: true,
    model: GEMINI_MODEL,
    metrics: queryRouter.getMetricsSnapshot()
  });
});

/**
 * Zero-Gemini-token RAG retrieval endpoint for browser WebLLM local inference.
 */
app.post('/api/zoel/retrieve', chatJsonParser, (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }

  const query = typeof req.body?.query === 'string' ? req.body.query.trim().slice(0, 1000) : '';
  if (!query) {
    return res.status(400).json({ ok: false, code: 'INVALID_REQUEST', error: 'Query is required.' });
  }

  const tokens = normalizeAndExpandTokens(query);
  const memoryMatches = memoryStore.searchMemory(tokens, ctx, 3);
  const retrieval = retrieveKnowledge(query, ctx.roleGroup, 5, memoryMatches);
  const routeDecision = queryRouter.routeQuery({
    query,
    tokens,
    roleGroup: ctx.roleGroup,
    userId: ctx.userId,
    languagePreference: ctx.languagePreference,
    memoryMatches,
    retrieval,
    preferLocalOnly: true
  });

  return res.json({
    ok: true,
    route: routeDecision.route,
    directReply: routeDecision.directReply || null,
    sourcesUsed: routeDecision.sourcesUsed,
    hasReliableMatch: retrieval.hasReliableMatch,
    formattedContext: retrieval.formattedContext,
    roleGroup: ctx.roleGroup
  });
});

app.post('/api/zoel/chat', chatJsonParser, rateLimiter, async (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }

  const { messages, error: validationError } = sanitizeConversation(req.body?.messages);
  if (validationError) {
    return res.status(400).json({ ok: false, code: 'INVALID_REQUEST', error: validationError });
  }

  const latestQuery = messages[messages.length - 1]?.content || '';
  const tokens = normalizeAndExpandTokens(latestQuery);
  const memoryMatches = memoryStore.searchMemory(tokens, ctx, 3);
  const preRetrieval = retrieveKnowledge(latestQuery, ctx.roleGroup, 5, memoryMatches);

  const routeDecision = queryRouter.routeQuery({
    query: latestQuery,
    tokens,
    roleGroup: ctx.roleGroup,
    userId: ctx.userId,
    languagePreference: ctx.languagePreference,
    memoryMatches,
    retrieval: preRetrieval
  });

  if (routeDecision.directReply) {
    return res.json({
      ok: true,
      reply: routeDecision.directReply,
      roleGroup: ctx.roleGroup,
      model: 'zoel-local-rag',
      route: routeDecision.route,
      sourcesUsed: routeDecision.sourcesUsed,
      cached: Boolean(routeDecision.cached)
    });
  }

  // Deduplicate identical concurrent in-flight Gemini requests
  const inFlightKey = routeDecision.cacheKey;
  if (inFlightKey && queryRouter.inFlight.has(inFlightKey)) {
    const sharedResult = await queryRouter.inFlight.get(inFlightKey);
    return res.status(sharedResult.httpStatus).json(sharedResult.payload);
  }

  const runGemini = async () => {
    const summarizedMessages = queryRouter.summarizeConversation(messages);
    const { systemInstruction, retrieval } = buildSystemInstruction({
      roleGroup: ctx.roleGroup,
      specificRole: ctx.specificRole,
      currentView: ctx.currentView,
      languagePreference: ctx.languagePreference,
      userName: ctx.userName,
      latestQuery,
      memoryMatches
    });

    const result = await geminiClient.generateReply({
      systemInstruction,
      messages: summarizedMessages
    });

    if (!result.ok) {
      return {
        httpStatus: result.status || 500,
        payload: { ok: false, code: result.code, error: result.error }
      };
    }

    queryRouter.recordGeminiUsage(result.usage);
    const sourcesUsed = retrieval.chunks.map((c) => c.source);
    if (inFlightKey) {
      queryRouter.setCached(inFlightKey, { reply: result.reply, sourcesUsed });
    }

    return {
      httpStatus: 200,
      payload: {
        ok: true,
        reply: result.reply,
        roleGroup: ctx.roleGroup,
        model: result.model,
        route: 'gemini',
        sourcesUsed,
        usage: result.usage || null
      }
    };
  };

  const promise = runGemini();
  if (inFlightKey) queryRouter.inFlight.set(inFlightKey, promise);

  try {
    const outcome = await promise;
    return res.status(outcome.httpStatus).json(outcome.payload);
  } finally {
    if (inFlightKey) queryRouter.inFlight.delete(inFlightKey);
  }
});

/**
 * Controlled Continuous Learning Endpoint:
 * Records verified helpful solutions or user corrections with strict verification separation.
 */
app.post('/api/zoel/feedback', chatJsonParser, (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }
  if (ctx.specificRole === 'public_visitor') {
    return res.status(403).json({ ok: false, code: 'AUTH_REQUIRED', error: 'Sign in to LMS to save verified knowledge.' });
  }

  const { question, answer, helpful, correctionText } = req.body || {};
  const cleanQuestion = typeof question === 'string' ? question.trim().slice(0, 400) : '';
  const cleanCorrection = typeof correctionText === 'string' ? correctionText.trim().slice(0, 1500) : '';
  const cleanAnswer = typeof answer === 'string' ? answer.trim().slice(0, 1500) : '';

  if (!cleanQuestion && !cleanCorrection) {
    return res.status(400).json({ ok: false, error: 'Question or correction text is required.' });
  }

  const isStaff = ctx.roleGroup === 'admin';
  const tenantScope = isStaff ? `role:${ctx.roleGroup}` : `user:${ctx.userId}`;
  const verificationStatus = isStaff ? 'verified' : 'user_submitted';

  if (cleanCorrection) {
    const saved = memoryStore.upsertKnowledge({
      title: cleanQuestion || cleanCorrection.slice(0, 80),
      question: cleanQuestion,
      content: cleanCorrection,
      sourceRef: isStaff ? 'admin_correction' : 'user_correction',
      category: 'correction',
      verificationStatus,
      tenantScope,
      roleGroup: ctx.roleGroup,
      actorUserId: ctx.userId,
      actorRole: ctx.specificRole,
      supersedeSimilar: true
    });
    queryRouter.invalidateCache();
    return res.json({
      ok: true,
      message: isStaff
        ? 'Verified correction saved to shared knowledge memory.'
        : 'Your correction has been saved to your scoped memory and marked user_submitted.',
      item: saved.item
    });
  }

  if (helpful && cleanAnswer) {
    const saved = memoryStore.upsertKnowledge({
      title: cleanQuestion || 'Verified Helpful Solution',
      question: cleanQuestion,
      content: cleanAnswer,
      sourceRef: isStaff ? 'admin_verified_solution' : 'learner_helpful_solution',
      category: 'solution',
      verificationStatus,
      tenantScope,
      roleGroup: ctx.roleGroup,
      actorUserId: ctx.userId,
      actorRole: ctx.specificRole
    });
    queryRouter.invalidateCache();
    return res.json({
      ok: true,
      message: isStaff
        ? 'Solution verified and saved to long-term memory.'
        : 'Helpful solution saved to your personal long-term memory.',
      item: saved.item,
      deduplicated: saved.deduplicated
    });
  }

  return res.json({ ok: true, message: 'Feedback noted.' });
});

/**
 * Document / PDF Upload & Chunking Endpoint:
 * Extracts text from PDF, TXT, MD, CSV, or JSON and stores searchable chunks with tenant isolation.
 */
app.post('/api/zoel/documents/upload', uploadJsonParser, async (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }
  if (ctx.specificRole === 'public_visitor') {
    return res.status(403).json({ ok: false, code: 'AUTH_REQUIRED', error: 'Sign in to LMS to upload documents.' });
  }

  const { filename, base64Data, mimeType, shareWithRole } = req.body || {};
  const extracted = await extractDocumentText({ filename, base64Data, mimeType });
  if (!extracted.ok) {
    return res.status(extracted.status || 400).json({ ok: false, error: extracted.error });
  }

  const chunks = chunkDocumentText(extracted.text, { chunkSize: 650, overlap: 100 });
  if (chunks.length === 0) {
    return res.status(422).json({ ok: false, error: 'Document contained no indexable text chunks.' });
  }

  const isStaff = ctx.roleGroup === 'admin';
  const tenantScope = isStaff && shareWithRole ? 'shared' : isStaff ? 'role:admin' : `user:${ctx.userId}`;
  const verificationStatus = isStaff ? 'verified' : 'user_submitted';
  const roleGroupForDoc = isStaff && shareWithRole ? 'all' : ctx.roleGroup;

  const limitedChunks = chunks.slice(0, 30); // Cap chunks per upload for lightweight storage
  const savedItems = limitedChunks.map((chunk, idx) =>
    memoryStore.upsertKnowledge({
      title: `${filename} (Part ${idx + 1}/${limitedChunks.length})`,
      question: filename,
      content: chunk,
      sourceRef: filename,
      category: 'document',
      verificationStatus,
      tenantScope,
      roleGroup: roleGroupForDoc,
      actorUserId: ctx.userId,
      actorRole: ctx.specificRole,
      deferSave: true
    }).item
  );
  memoryStore.flush();

  queryRouter.invalidateCache();
  return res.json({
    ok: true,
    filename,
    fileType: extracted.fileType,
    chunksIndexed: savedItems.length,
    verificationStatus,
    tenantScope
  });
});

app.post('/api/zoel/knowledge/list', chatJsonParser, (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }
  const items = memoryStore.listForContext(ctx);
  return res.json({
    ok: true,
    items,
    auditLog: ctx.roleGroup === 'admin' ? memoryStore.getRecentAudit(20) : []
  });
});

app.post('/api/zoel/knowledge/:id/verify', chatJsonParser, (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }
  const result = memoryStore.verifyItem(req.params.id, {
    actorUserId: ctx.userId,
    actorRole: ctx.specificRole,
    roleGroup: ctx.roleGroup,
    updatedContent: req.body?.content
  });
  if (!result.ok) {
    return res.status(result.status || 400).json({ ok: false, error: result.error });
  }
  queryRouter.invalidateCache();
  return res.json({ ok: true, item: result.item });
});

app.delete('/api/zoel/knowledge/:id', chatJsonParser, (req, res) => {
  const ctx = validateUserContext(req.body?.userContext);
  if (!ctx.ok) {
    return res.status(ctx.status).json({ ok: false, code: ctx.code, error: ctx.error });
  }
  const result = memoryStore.deleteItem(req.params.id, {
    actorUserId: ctx.userId,
    actorRole: ctx.specificRole,
    roleGroup: ctx.roleGroup
  });
  if (!result.ok) {
    return res.status(result.status || 400).json({ ok: false, error: result.error });
  }
  queryRouter.invalidateCache();
  return res.json({ ok: true });
});

// Real Human Studio Neural Voice TTS Endpoint (Google Studio Quality)
app.get('/api/zoel/tts', async (req, res) => {
  try {
    const rawText = String(req.query.text || '').trim();
    if (!rawText) return res.status(400).send('Text is required');

    // Clean text of markdown, links, brackets, and course tags
    const clean = rawText
      .replace(/\[COURSE_CARD:[^\]]+\]/gi, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_#`~>•]/g, ' ')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!clean) return res.status(400).send('No speakable text');

    const isHindi = /[\u0900-\u097F]/.test(clean) || req.query.lang === 'hi';
    const lang = isHindi ? 'hi-IN' : 'en-IN';

    // Split into sentence chunks under 180 chars for Google TTS
    const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
    const chunks = [];
    let cur = '';
    for (const s of sentences) {
      if ((cur + ' ' + s).length > 180) {
        if (cur) chunks.push(cur.trim());
        cur = s;
      } else {
        cur += (cur ? ' ' : '') + s;
      }
    }
    if (cur) chunks.push(cur.trim());

    // Limit to first 6 chunks (~1000 chars) for fast real-time audio replies
    const selectedChunks = chunks.slice(0, 6);
    const buffers = [];

    for (const chunk of selectedChunks) {
      const url =
        'https://translate.google.com/translate_tts?ie=UTF-8&q=' +
        encodeURIComponent(chunk) +
        '&tl=' +
        lang +
        '&client=tw-ob';
      const googleRes = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (googleRes.ok) {
        const ab = await googleRes.arrayBuffer();
        buffers.push(Buffer.from(ab));
      }
    }

    if (buffers.length === 0) {
      return res.status(502).send('TTS synthesis failed');
    }

    const mp3Buffer = Buffer.concat(buffers);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', mp3Buffer.length);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(mp3Buffer);
  } catch (err) {
    console.error('TTS endpoint error:', err);
    return res.status(500).send('Internal TTS error');
  }
});

app.use((err, _req, res, _next) => {
  if (err?.message === 'CORS origin not allowed') {
    return res.status(403).json({ ok: false, code: 'CORS_BLOCKED', error: 'Origin not permitted.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, code: 'PAYLOAD_TOO_LARGE', error: 'Request payload exceeds size limit.' });
  }
  return res.status(500).json({ ok: false, code: 'SERVER_ERROR', error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`ZOEL AI backend listening on http://localhost:${PORT} (model: ${GEMINI_MODEL}, hybrid RAG + WebLLM ready)`);
});
