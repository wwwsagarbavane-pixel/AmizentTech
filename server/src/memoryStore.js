import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const MEMORY_FILE = path.join(DATA_DIR, 'zoel_memory.json');
const AUDIT_FILE = path.join(DATA_DIR, 'zoel_audit.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  ensureDataDir();
  const payload = JSON.stringify(data, null, 2);
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(tmpPath, payload, 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    // Windows Defender / indexer can transiently lock rapid renames with EPERM
    fs.writeFileSync(filePath, payload, 'utf8');
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // Ignore temp cleanup error
    }
  }
}

function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function jaccardSimilarity(a, b) {
  const setA = new Set(normalizeText(a).split(' ').filter((w) => w.length > 2));
  const setB = new Set(normalizeText(b).split(' ').filter((w) => w.length > 2));
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const w of setA) {
    if (setB.has(w)) intersection += 1;
  }
  return intersection / (setA.size + setB.size - intersection);
}

export class ZoelMemoryStore {
  constructor() {
    ensureDataDir();
    this.items = readJsonSafe(MEMORY_FILE, []);
    this.auditLog = readJsonSafe(AUDIT_FILE, []);
  }

  privateSave() {
    writeJsonAtomic(MEMORY_FILE, this.items);
  }

  flush() {
    writeJsonAtomic(MEMORY_FILE, this.items);
    writeJsonAtomic(AUDIT_FILE, this.auditLog);
  }

  appendAudit({ action, itemId, actorUserId, actorRole, detail }, deferSave = false) {
    const entry = {
      id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      action,
      itemId,
      actorUserId,
      actorRole,
      detail
    };
    this.auditLog.unshift(entry);
    if (this.auditLog.length > 500) {
      this.auditLog = this.auditLog.slice(0, 500);
    }
    if (!deferSave) {
      writeJsonAtomic(AUDIT_FILE, this.auditLog);
    }
  }

  /**
   * Strict multi-tenant & role isolation:
   * - Never mixes another user's private `user:<otherId>` memory.
   * - Never exposes `admin` scoped items to `student` or `public_visitor`.
   */
  isAuthorizedForContext(item, { userId, roleGroup, specificRole }) {
    if (!item || item.verificationStatus === 'outdated') return false;
    if (roleGroup === 'student' && item.roleGroup === 'admin') return false;
    if (specificRole === 'public_visitor') {
      return item.tenantScope === 'shared' && item.verificationStatus === 'verified';
    }
    if (item.tenantScope === 'shared') return true;
    if (item.tenantScope === `role:${roleGroup}`) return true;
    if (item.tenantScope === `user:${userId}`) return true;
    return false;
  }

  listForContext({ userId, roleGroup, specificRole, includeOutdated = false }) {
    return this.items.filter((item) => {
      if (!includeOutdated && item.verificationStatus === 'outdated') return false;
      if (roleGroup === 'admin') {
        return (
          item.tenantScope === 'shared' ||
          item.tenantScope === 'role:admin' ||
          item.tenantScope === 'role:student' ||
          item.tenantScope === `user:${userId}` ||
          specificRole === 'super_admin'
        );
      }
      return this.isAuthorizedForContext(item, { userId, roleGroup, specificRole });
    });
  }

  searchMemory(tokens, { userId, roleGroup, specificRole }, topK = 3) {
    if (!Array.isArray(tokens) || tokens.length === 0) return [];
    const authorized = this.items.filter((item) =>
      this.isAuthorizedForContext(item, { userId, roleGroup, specificRole })
    );

    return authorized
      .map((item) => {
        const hayTitle = `${item.title || ''} ${item.question || ''}`.toLowerCase();
        const hayBody = String(item.content || '').toLowerCase();
        let score = 0;

        for (const tok of tokens) {
          if (hayTitle.includes(tok)) score += 4.2;
          const matches = hayBody.split(tok).length - 1;
          if (matches > 0) score += Math.min(matches, 3) * 1.5;
        }

        // Verified facts/solutions rank above unverified/user_submitted items
        if (score > 0 && item.verificationStatus === 'verified') score += 2.0;
        if (score > 0 && item.category === 'correction') score += 1.2;

        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }

  upsertKnowledge({
    title,
    question = '',
    content,
    sourceRef,
    category,
    verificationStatus,
    tenantScope,
    roleGroup,
    actorUserId,
    actorRole,
    supersedeSimilar = false,
    deferSave = false
  }) {
    const now = new Date().toISOString();
    const cleanContent = String(content || '').trim();
    const cleanTitle = String(title || question || 'Learned Knowledge').trim().slice(0, 120);

    // Check for duplicate or outdated match within the same tenantScope
    const existing = this.items.find(
      (item) =>
        item.verificationStatus !== 'outdated' &&
        item.tenantScope === tenantScope &&
        item.category === category &&
        (jaccardSimilarity(`${item.title} ${item.question} ${item.content}`, `${cleanTitle} ${question} ${cleanContent}`) >= 0.72)
    );

    if (existing && !supersedeSimilar) {
      existing.content = cleanContent;
      existing.title = cleanTitle;
      if (question) existing.question = question;
      existing.sourceRef = sourceRef || existing.sourceRef;
      existing.updatedAt = now;
      existing.usageCount = (existing.usageCount || 1) + 1;
      if (verificationStatus === 'verified') {
        existing.verificationStatus = 'verified';
      }
      if (!deferSave) this.privateSave();
      this.appendAudit({
        action: 'update',
        itemId: existing.id,
        actorUserId,
        actorRole,
        detail: `Deduplicated & updated ${category}: ${cleanTitle}`
      }, deferSave);
      return { item: existing, deduplicated: true };
    }

    if (supersedeSimilar) {
      for (const item of this.items) {
        if (
          item.verificationStatus !== 'outdated' &&
          item.tenantScope === tenantScope &&
          jaccardSimilarity(`${item.title} ${item.question}`, `${cleanTitle} ${question}`) >= 0.65
        ) {
          item.verificationStatus = 'outdated';
          item.updatedAt = now;
          this.appendAudit({
            action: 'mark_outdated',
            itemId: item.id,
            actorUserId,
            actorRole,
            detail: `Superseded by new correction: ${cleanTitle}`
          }, deferSave);
        }
      }
    }

    const created = {
      id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle,
      question: String(question || '').trim(),
      content: cleanContent,
      sourceRef: sourceRef || 'user_feedback',
      category: category || 'solution',
      createdAt: now,
      updatedAt: now,
      verificationStatus: verificationStatus || 'user_submitted',
      relevanceScore: verificationStatus === 'verified' ? 1.0 : 0.7,
      usageCount: 1,
      tenantScope,
      roleGroup: roleGroup || 'student',
      createdBy: actorUserId
    };

    this.items.unshift(created);
    if (!deferSave) this.privateSave();
    this.appendAudit({
      action: 'create',
      itemId: created.id,
      actorUserId,
      actorRole,
      detail: `Stored ${created.verificationStatus} ${created.category}: ${cleanTitle}`
    }, deferSave);
    return { item: created, deduplicated: false };
  }

  verifyItem(id, { actorUserId, actorRole, roleGroup, updatedContent }) {
    if (roleGroup !== 'admin') {
      return { ok: false, status: 403, error: 'Only authorized administrators or instructors can verify shared knowledge.' };
    }
    const target = this.items.find((i) => i.id === id);
    if (!target) return { ok: false, status: 404, error: 'Knowledge item not found.' };

    target.verificationStatus = 'verified';
    target.relevanceScore = 1.0;
    if (typeof updatedContent === 'string' && updatedContent.trim()) {
      target.content = updatedContent.trim();
    }
    target.updatedAt = new Date().toISOString();
    this.privateSave();
    this.appendAudit({
      action: 'verify',
      itemId: id,
      actorUserId,
      actorRole,
      detail: `Verified knowledge item: ${target.title}`
    });
    return { ok: true, item: target };
  }

  deleteItem(id, { actorUserId, actorRole, roleGroup }) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return { ok: false, status: 404, error: 'Knowledge item not found.' };

    const target = this.items[idx];
    const isOwner = target.createdBy === actorUserId || target.tenantScope === `user:${actorUserId}`;
    if (roleGroup !== 'admin' && !isOwner) {
      return { ok: false, status: 403, error: 'You can only delete your own stored knowledge items.' };
    }

    this.items.splice(idx, 1);
    this.privateSave();
    this.appendAudit({
      action: 'delete',
      itemId: id,
      actorUserId,
      actorRole,
      detail: `Deleted knowledge item: ${target.title}`
    });
    return { ok: true };
  }

  getRecentAudit(limit = 30) {
    return this.auditLog.slice(0, limit);
  }
}
