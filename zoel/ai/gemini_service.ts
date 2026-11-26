import { GoogleGenAI } from '@google/genai';

export interface ZoelChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface GeminiGenerateResult {
  ok: boolean;
  reply?: string;
  model?: string;
  status?: number;
  code?: string;
  error?: string;
}

export class ZoelGeminiService {
  private readonly apiKey: string;
  private readonly model: string;
  private readonly maxOutputTokens: number;
  private readonly client: GoogleGenAI | null;
  private quotaExhaustedUntil = 0;

  constructor(options: {
    apiKey?: string;
    model?: string;
    maxOutputTokens?: number;
  }) {
    this.apiKey = (options.apiKey || '').trim();
    this.model = options.model || 'gemini-3.5-flash-lite';
    this.maxOutputTokens = options.maxOutputTokens || 700;
    this.client = this.isConfigured() ? new GoogleGenAI({ apiKey: this.apiKey }) : null;
  }

  isConfigured(): boolean {
    return Boolean(this.apiKey && !this.apiKey.includes('your_google_gemini'));
  }

  isQuotaExhausted(): boolean {
    if (this.quotaExhaustedUntil === 0) return false;
    if (Date.now() >= this.quotaExhaustedUntil) {
      this.quotaExhaustedUntil = 0;
      return false;
    }
    return true;
  }

  private markQuotaExhausted(seconds = 1800): void {
    this.quotaExhaustedUntil = Date.now() + Math.min(Math.max(seconds, 60), 86400) * 1000;
  }

  async generateReply(
    systemInstruction: string,
    messages: ZoelChatMessage[]
  ): Promise<GeminiGenerateResult> {
    if (!this.client) {
      return {
        ok: false,
        status: 503,
        code: 'API_KEY_MISSING',
        error: 'ZOEL AI is not configured yet. Please set GEMINI_API_KEY on the backend.'
      };
    }

    if (this.isQuotaExhausted()) {
      return {
        ok: false,
        status: 429,
        code: 'QUOTA_EXHAUSTED',
        error:
          'Free-tier AI quota is exhausted. Requests are paused to preserve the ₹0 budget. Please contact support via Settings -> Help & Support.'
      };
    }

    try {
      const contents = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await this.client.models.generateContent({
        model: this.model,
        contents,
        config: {
          systemInstruction,
          temperature: 0.3,
          topP: 0.9,
          maxOutputTokens: this.maxOutputTokens
        }
      });

      const reply = (response.text || '').trim();
      if (!reply) {
        return {
          ok: false,
          status: 502,
          code: 'EMPTY_RESPONSE',
          error: 'ZOEL AI received an empty response. Please try again.'
        };
      }

      return {
        ok: true,
        reply,
        model: this.model
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      const status = (err as { status?: number })?.status;

      if (status === 429 || /quota|resource_exhausted|429/i.test(message)) {
        this.markQuotaExhausted(1800);
        return {
          ok: false,
          status: 429,
          code: 'QUOTA_EXHAUSTED',
          error:
            'Free-tier AI quota is exhausted. Requests are paused to preserve the ₹0 budget. Please use Settings -> Help & Support.'
        };
      }

      if (status === 503 || /unavailable|high demand|503/i.test(message)) {
        return {
          ok: false,
          status: 503,
          code: 'AI_BUSY',
          error: 'Free-tier AI model is temporarily busy. Please retry in a few seconds.'
        };
      }

      return {
        ok: false,
        status: 502,
        code: 'AI_UPSTREAM_ERROR',
        error: 'ZOEL AI could not generate a response right now. Please try again.'
      };
    }
  }
}
