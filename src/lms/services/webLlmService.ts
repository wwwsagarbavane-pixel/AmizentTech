export type WebLlmModelId =
  | 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC'
  | 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC';

export const WEBLLM_MODEL_OPTIONS: { id: WebLlmModelId; label: string; sizeHint: string }[] = [
  {
    id: 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC',
    label: 'Qwen2.5 0.5B (Smallest)',
    sizeHint: '~350 MB • Fastest'
  },
  {
    id: 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC',
    label: 'Qwen2.5 1.5B (Balanced)',
    sizeHint: '~900 MB • Higher accuracy'
  }
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedEngine: any = null;
let loadedModelId: WebLlmModelId | null = null;

export async function checkWebGpuSupport(): Promise<{ supported: boolean; reason?: string }> {
  if (typeof navigator === 'undefined' || !('gpu' in navigator)) {
    return {
      supported: false,
      reason: 'WebGPU is not supported in this browser. Falling back to server RAG + Gemini Free Tier.'
    };
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const adapter = await (navigator as any).gpu.requestAdapter();
    if (!adapter) {
      return {
        supported: false,
        reason: 'No compatible WebGPU hardware adapter found. Using lightweight server fallback.'
      };
    }
    return { supported: true };
  } catch {
    return {
      supported: false,
      reason: 'WebGPU adapter check failed. Using lightweight server fallback.'
    };
  }
}

export function getLoadedWebLlmModel(): WebLlmModelId | null {
  return cachedEngine ? loadedModelId : null;
}

export async function loadLocalWebLlmModel(
  modelId: WebLlmModelId,
  onProgress: (progressText: string, percent: number) => void
): Promise<{ ok: boolean; error?: string }> {
  const gpu = await checkWebGpuSupport();
  if (!gpu.supported) {
    return { ok: false, error: gpu.reason };
  }

  try {
    if (cachedEngine && loadedModelId === modelId) {
      return { ok: true };
    }
    if (cachedEngine) {
      await unloadLocalWebLlmModel();
    }

    onProgress('Initializing WebLLM runtime...', 5);
    const webllm = await import('@mlc-ai/web-llm');
    const engine = await webllm.CreateMLCEngine(modelId, {
      initProgressCallback: (report: { text?: string; progress?: number }) => {
        const pct = Math.round((report?.progress || 0) * 100);
        onProgress(report?.text || 'Loading quantized weights...', pct);
      }
    });

    cachedEngine = engine;
    loadedModelId = modelId;
    onProgress('Local model ready in browser cache.', 100);
    return { ok: true };
  } catch (err) {
    cachedEngine = null;
    loadedModelId = null;
    const msg = err instanceof Error ? err.message : 'Model download or WebGPU initialization failed.';
    return { ok: false, error: `${msg} Falling back to server RAG + Gemini Free Tier.` };
  }
}

export async function unloadLocalWebLlmModel(): Promise<void> {
  try {
    if (cachedEngine && typeof cachedEngine.unload === 'function') {
      await cachedEngine.unload();
    }
  } catch {
    // Ignore unload errors
  } finally {
    cachedEngine = null;
    loadedModelId = null;
  }
}

export async function generateWithLocalWebLlm(params: {
  ragContext: string;
  question: string;
  roleLabel: string;
  onTokenDelta: (partialText: string) => void;
}): Promise<{ ok: boolean; reply?: string; error?: string }> {
  if (!cachedEngine) {
    return { ok: false, error: 'Local model is not loaded.' };
  }

  try {
    const systemPrompt = [
      `You are ZOEL AI, the AmIzent LMS assistant for ${params.roleLabel}.`,
      'Answer concisely in numbered steps using ONLY the retrieved context below.',
      'If the context does not answer the question, say "NEEDS_CLOUD_REASONING".',
      '',
      'RETRIEVED CONTEXT:',
      params.ragContext
    ].join('\n');

    const stream = await cachedEngine.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: params.question }
      ],
      temperature: 0.2,
      max_tokens: 320,
      stream: true
    });

    let fullText = '';
    for await (const chunk of stream) {
      const delta = chunk?.choices?.[0]?.delta?.content || '';
      if (delta) {
        fullText += delta;
        params.onTokenDelta(fullText);
      }
    }

    const clean = fullText.trim();
    if (!clean || clean.includes('NEEDS_CLOUD_REASONING')) {
      return { ok: false, error: 'Local confidence insufficient; routing to Gemini.' };
    }
    return { ok: true, reply: clean };
  } catch {
    return { ok: false, error: 'Local inference failed; routing to Gemini.' };
  }
}
