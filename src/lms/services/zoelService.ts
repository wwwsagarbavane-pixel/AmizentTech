import {
  ZoelConversation,
  ZoelHealthStatus,
  ZoelKnowledgeItem,
  ZoelMessage,
  ZoelMetricsSnapshot,
  ZoelRoleGroup,
  ZoelUserContextPayload
} from '../types/zoelTypes';

const API_BASE = '/api/zoel';
const STORAGE_PREFIX = 'amizent_zoel_history_v1';
const MAX_STORED_CONVERSATIONS = 15;

export interface ZoelChatResponse {
  ok: boolean;
  reply?: string;
  error?: string;
  code?: string;
  route?: string;
  sourcesUsed?: string[];
  cached?: boolean;
}

export interface ZoelRetrieveResponse {
  ok: boolean;
  route?: string;
  directReply?: string | null;
  sourcesUsed?: string[];
  hasReliableMatch?: boolean;
  formattedContext?: string;
  error?: string;
}

export async function checkZoelHealth(): Promise<ZoelHealthStatus> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(`${API_BASE}/health`, { signal: controller.signal });
    const data = await res.json().catch(() => ({}));
    if (data?.status === 'quota_exhausted') return 'quota_exhausted';
    if (data?.status === 'unconfigured') return 'unconfigured';
    if (res.ok && data?.ok) return 'online';
    return 'offline';
  } catch {
    return 'offline';
  } finally {
    window.clearTimeout(timer);
  }
}

export async function retrieveZoelRag(
  query: string,
  userContext: ZoelUserContextPayload
): Promise<ZoelRetrieveResponse> {
  try {
    const res = await fetch(`${API_BASE}/retrieve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, userContext })
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Retrieval unavailable' };
  }
}

export async function sendZoelChat(
  messages: Pick<ZoelMessage, 'role' | 'content'>[],
  userContext: ZoelUserContextPayload
): Promise<ZoelChatResponse> {
  const cleanMessages = messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content }));

  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: cleanMessages, userContext })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        code: data?.code || `HTTP_${res.status}`,
        error:
          data?.error ||
          'ZOEL AI could not respond right now. Please try again or contact AmIzent Support.'
      };
    }

    return {
      ok: true,
      reply: data.reply,
      route: data.route,
      sourcesUsed: data.sourcesUsed || [],
      cached: Boolean(data.cached)
    };
  } catch {
    return {
      ok: false,
      code: 'OFFLINE',
      error:
        'ZOEL AI backend appears offline or unreachable. Ensure the Node.js server is running or use Settings -> Help & Support.'
    };
  }
}

export async function submitZoelFeedback(params: {
  question: string;
  answer?: string;
  helpful?: boolean;
  correctionText?: string;
  userContext: ZoelUserContextPayload;
}): Promise<{ ok: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Could not save feedback while offline.' };
  }
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

export async function uploadZoelDocument(params: {
  file: File;
  userContext: ZoelUserContextPayload;
  shareWithRole?: boolean;
}): Promise<{ ok: boolean; chunksIndexed?: number; verificationStatus?: string; error?: string }> {
  try {
    const base64Data = await readFileAsBase64(params.file);
    const res = await fetch(`${API_BASE}/documents/upload`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: params.file.name,
        mimeType: params.file.type,
        base64Data,
        shareWithRole: Boolean(params.shareWithRole),
        userContext: params.userContext
      })
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Document upload failed.' };
  }
}

export async function listZoelKnowledge(
  userContext: ZoelUserContextPayload
): Promise<{ ok: boolean; items: ZoelKnowledgeItem[] }> {
  try {
    const res = await fetch(`${API_BASE}/knowledge/list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userContext })
    });
    const data = await res.json();
    return { ok: Boolean(data?.ok), items: data?.items || [] };
  } catch {
    return { ok: false, items: [] };
  }
}

export async function verifyZoelKnowledge(
  id: string,
  userContext: ZoelUserContextPayload
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/knowledge/${encodeURIComponent(id)}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userContext })
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Verification failed.' };
  }
}

export async function deleteZoelKnowledge(
  id: string,
  userContext: ZoelUserContextPayload
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/knowledge/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userContext })
    });
    return await res.json();
  } catch {
    return { ok: false, error: 'Delete failed.' };
  }
}

export async function fetchZoelMetrics(): Promise<ZoelMetricsSnapshot | null> {
  try {
    const res = await fetch(`${API_BASE}/metrics`);
    const data = await res.json();
    return data?.metrics || null;
  } catch {
    return null;
  }
}

function getHistoryStorageKey(userId: string, roleGroup: ZoelRoleGroup): string {
  return `${STORAGE_PREFIX}_${userId}_${roleGroup}`;
}

export function loadZoelConversations(
  userId: string,
  roleGroup: ZoelRoleGroup
): ZoelConversation[] {
  try {
    const raw = localStorage.getItem(getHistoryStorageKey(userId, roleGroup));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveZoelConversations(
  userId: string,
  roleGroup: ZoelRoleGroup,
  conversations: ZoelConversation[]
): void {
  try {
    const trimmed = conversations.slice(0, MAX_STORED_CONVERSATIONS);
    localStorage.setItem(getHistoryStorageKey(userId, roleGroup), JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function clearZoelConversations(
  userId: string,
  roleGroup: ZoelRoleGroup
): void {
  try {
    localStorage.removeItem(getHistoryStorageKey(userId, roleGroup));
  } catch {
    // Ignore storage errors
  }
}
