import { GoogleGenAI } from '@google/genai';

/**
 * Google Gemini API (Free Tier) Client using the official @google/genai SDK.
 * Strict ₹0 budget policy:
 * - No paid fallback models.
 * - Immediately stops AI calls when free quota is exhausted (429 / RESOURCE_EXHAUSTED).
 */
export class GeminiFreeTierClient {
  constructor({ apiKey, model = 'gemini-3.5-flash-lite', maxOutputTokens = 700 }) {
    this.apiKey = (apiKey || '').trim();
    this.model = model;
    this.maxOutputTokens = Number(maxOutputTokens) || 700;
    this.quotaExhaustedUntil = 0;
    this.client = this.isConfigured() ? new GoogleGenAI({ apiKey: this.apiKey }) : null;
  }

  isConfigured() {
    return Boolean(this.apiKey && !this.apiKey.includes('your_google_gemini'));
  }

  isQuotaExhausted() {
    if (this.quotaExhaustedUntil === 0) return false;
    if (Date.now() >= this.quotaExhaustedUntil) {
      this.quotaExhaustedUntil = 0;
      return false;
    }
    return true;
  }

  markQuotaExhausted(retryDelaySeconds = 1800) {
    const boundedSeconds = Math.min(Math.max(retryDelaySeconds, 60), 86400);
    this.quotaExhaustedUntil = Date.now() + boundedSeconds * 1000;
  }

  async generateReply({ systemInstruction, messages }) {
    if (!this.client) {
      return {
        ok: false,
        status: 503,
        code: 'API_KEY_MISSING',
        error: 'ZOEL AI is not configured yet. Please set GEMINI_API_KEY on the backend server.'
      };
    }

    if (this.isQuotaExhausted()) {
      return {
        ok: false,
        status: 429,
        code: 'QUOTA_EXHAUSTED',
        error:
          'Free-tier AI quota is currently exhausted. ZOEL AI has paused requests to stay within the ₹0 free-tier limit. Please contact AmIzent Support.'
      };
    }

    const contents = messages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    try {
      const response = await Promise.race([
        this.client.models.generateContent({
          model: this.model,
          contents,
          config: {
            systemInstruction,
            temperature: 0.3,
            topP: 0.9,
            maxOutputTokens: this.maxOutputTokens
          }
        }),
        new Promise((_, reject) => {
          const err = new Error('Gemini request timed out');
          err.name = 'AbortError';
          setTimeout(() => reject(err), 35_000).unref?.();
        })
      ]);

      const candidate = response?.candidates?.[0];
      if (candidate?.finishReason === 'SAFETY') {
        return {
          ok: true,
          reply:
            'I cannot assist with that specific request. Please ask an AmIzent LMS question or contact support via Settings -> Help & Support.',
          model: this.model
        };
      }

      const text = (response?.text || '').trim();
      if (!text) {
        return {
          ok: false,
          status: 502,
          code: 'EMPTY_RESPONSE',
          error: 'ZOEL AI received an empty response. Please rephrase your question and try again.'
        };
      }

      return {
        ok: true,
        reply: text,
        model: response?.modelVersion || this.model,
        usage: response?.usageMetadata || null
      };
    } catch (err) {
      if (err?.name === 'AbortError') {
        return {
          ok: false,
          status: 504,
          code: 'AI_TIMEOUT',
          error: 'ZOEL AI timed out while waiting for a response. Please try again.'
        };
      }

      const msg = err?.message || String(err);
      const status = err?.status;

      if (status === 429 || /quota|rate limit|resource_exhausted|429/i.test(msg)) {
        this.markQuotaExhausted(1800);
        return {
          ok: false,
          status: 429,
          code: 'QUOTA_EXHAUSTED',
          error:
            'Free-tier AI quota is exhausted. Requests are paused to preserve the ₹0 budget. Please contact AmIzent Support via Settings -> Help & Support.'
        };
      }

      if (status === 401 || status === 403) {
        return {
          ok: false,
          status: 502,
          code: 'AI_AUTH_ERROR',
          error: 'ZOEL AI backend credentials could not be verified. Please contact an administrator.'
        };
      }

      if (status === 503 || /unavailable|high demand|503/i.test(msg)) {
        return {
          ok: false,
          status: 503,
          code: 'AI_BUSY',
          error: 'ZOEL AI is experiencing temporary high demand on the free tier. Please try again in a few seconds.'
        };
      }

      return {
        ok: false,
        status: 502,
        code: 'AI_UPSTREAM_ERROR',
        error: 'ZOEL AI could not generate a response right now. Please try again in a moment.'
      };
    }
  }
}
