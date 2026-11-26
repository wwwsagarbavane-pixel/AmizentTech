import { LmsRole, LmsView } from './lmsTypes';

export type ZoelRoleGroup = 'student' | 'admin';

export type ZoelLanguage = 'auto' | 'en' | 'hi' | 'hinglish';

export type ZoelHealthStatus =
  | 'checking'
  | 'online'
  | 'offline'
  | 'quota_exhausted'
  | 'unconfigured';

export interface ZoelMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
  timestamp: string;
  errorCode?: string;
  showSupportAction?: boolean;
  route?: string;
  sourcesUsed?: string[];
  cached?: boolean;
  feedbackSaved?: string;
}

export interface ZoelConversation {
  id: string;
  title: string;
  roleGroup: ZoelRoleGroup;
  updatedAt: string;
  messages: ZoelMessage[];
}

export interface ZoelUserContextPayload {
  userId: string;
  userName: string;
  role: LmsRole | 'public_visitor';
  currentView: LmsView | 'landing_page';
  languagePreference: ZoelLanguage;
}

export interface ZoelKnowledgeItem {
  id: string;
  title: string;
  question?: string;
  content: string;
  sourceRef: string;
  category: 'fact' | 'solution' | 'correction' | 'document' | 'preference';
  createdAt: string;
  updatedAt: string;
  verificationStatus: 'verified' | 'user_submitted' | 'unverified' | 'outdated';
  tenantScope: string;
  roleGroup: string;
}

export interface ZoelMetricsSnapshot {
  totalRequests: number;
  apiCalls: number;
  cacheHits: number;
  localMemoryHits: number;
  localKnowledgeHits: number;
  clarificationHits: number;
  localWebLlmHints: number;
  inputTokens: number;
  outputTokens: number;
  estimatedCallsSaved: number;
}
