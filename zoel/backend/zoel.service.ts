import fs from 'node:fs';
import path from 'node:path';
import { ZoelKnowledgeRetriever, ZoelRole } from '../ai/knowledge_retriever';
import { ZoelGeminiService, ZoelChatMessage } from '../ai/gemini_service';

export interface ZoelChatRequestDto {
  messages: ZoelChatMessage[];
  userContext: {
    userId: string;
    userName?: string;
    role: string;
    currentView?: string;
    languagePreference?: 'auto' | 'en' | 'hi' | 'hinglish';
  };
}

const STUDENT_ROLES = new Set(['individual_learner', 'corporate_learner']);
const ADMIN_ROLES = new Set(['instructor', 'org_admin', 'org_manager', 'super_admin']);

export class ZoelService {
  private readonly retriever: ZoelKnowledgeRetriever;
  private readonly gemini: ZoelGeminiService;
  private readonly promptTemplate: string;

  constructor(zoelRootDir: string) {
    this.retriever = new ZoelKnowledgeRetriever(path.join(zoelRootDir, 'knowledge'));
    this.promptTemplate = fs.readFileSync(
      path.join(zoelRootDir, 'ai', 'system_prompt.txt'),
      'utf8'
    );
    this.gemini = new ZoelGeminiService({
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      maxOutputTokens: Number(process.env.GEMINI_MAX_OUTPUT_TOKENS) || 700
    });
  }

  getHealth() {
    const configured = this.gemini.isConfigured();
    const quotaExhausted = this.gemini.isQuotaExhausted();
    return {
      ok: configured && !quotaExhausted,
      status: !configured ? 'unconfigured' : quotaExhausted ? 'quota_exhausted' : 'online',
      service: 'ZOEL AI Knowledge Engine',
      freeTierOnly: true,
      quotaExhausted
    };
  }

  async handleChat(dto: ZoelChatRequestDto) {
    const rawRole = dto.userContext?.role || '';
    if (!STUDENT_ROLES.has(rawRole) && !ADMIN_ROLES.has(rawRole)) {
      return { ok: false, status: 403, code: 'INVALID_ROLE_CONTEXT', error: 'Unauthorized role.' };
    }

    const roleGroup: ZoelRole = STUDENT_ROLES.has(rawRole) ? 'STUDENT' : 'ADMIN';
    const latestQuestion = dto.messages[dto.messages.length - 1]?.content || '';
    const retrieval = this.retriever.retrieve(latestQuestion, roleGroup, 5);

    const systemPrompt = this.promptTemplate
      .replace('{{ROLE_GROUP}}', roleGroup)
      .replace('{{ROLE_LABEL}}', rawRole)
      .replace('{{CURRENT_VIEW}}', dto.userContext.currentView || 'overview')
      .replace('{{RETRIEVED_CONTEXT}}', retrieval.formattedContext);

    return this.gemini.generateReply(systemPrompt, dto.messages.slice(-12));
  }
}
