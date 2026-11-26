import fs from 'node:fs';
import path from 'node:path';

export type ZoelRole = 'STUDENT' | 'ADMIN';

export interface KnowledgeChunk {
  id: string;
  source: string;
  title: string;
  roleScope: 'all' | 'student' | 'admin';
  content: string;
  score?: number;
}

export interface RetrievalResult {
  chunks: KnowledgeChunk[];
  hasReliableMatch: boolean;
  formattedContext: string;
}

const MULTILINGUAL_SYNONYMS: Record<string, string[]> = {
  kaise: ['how', 'steps'],
  kahan: ['where', 'find'],
  karu: ['submit', 'do'],
  karen: ['submit', 'do', 'join'],
  jama: ['submit', 'upload'],
  daalu: ['upload', 'submit'],
  bheju: ['submit', 'send'],
  jode: ['join'],
  judu: ['join'],
  ज्वाइन: ['join'],
  जुड़ें: ['join'],
  लाइव: ['live'],
  क्लास: ['class', 'classes'],
  कक्षा: ['class', 'classes'],
  असाइनमेंट: ['assignment', 'assignments'],
  सबमिट: ['submit', 'upload'],
  कोर्स: ['course', 'courses'],
  लॉगिन: ['login', 'sign in'],
  पासवर्ड: ['password', 'forgot'],
  व्हाट्सएप: ['whatsapp', 'group'],
  ग्रुप: ['group'],
  सपोर्ट: ['support', 'help', 'ticket'],
  अपलोड: ['upload', 'create'],
  बनाएं: ['create', 'add'],
  एडमिन: ['admin'],
  छात्र: ['student', 'students'],
  nai: ['not', 'cannot'],
  nahi: ['not', 'cannot'],
  chalu: ['working', 'load'],
  khul: ['open', 'access'],
  dikhega: ['find', 'where', 'view'],
  mil: ['find', 'where']
};

const STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'to', 'of', 'in', 'on', 'for', 'and', 'or', 'i', 'my', 'me',
  'how', 'do', 'can', 'where', 'what', 'am', 'are', 'with', 'this', 'that', 'it', 'be',
  'main', 'mera', 'meri', 'ko', 'ka', 'ki', 'ke', 'hai', 'hoon', 'se', 'par', 'mein'
]);

function normalizeAndExpandTokens(query: string): string[] {
  const rawTokens = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const expanded = new Set<string>();
  for (const tok of rawTokens) {
    if (!STOP_WORDS.has(tok) && tok.length > 1) {
      expanded.add(tok);
    }
    const synonyms = MULTILINGUAL_SYNONYMS[tok];
    if (synonyms) {
      for (const syn of synonyms) expanded.add(syn);
    }
  }
  return Array.from(expanded);
}

function splitMarkdownSections(
  markdown: string,
  source: string,
  roleScope: 'all' | 'student' | 'admin'
): KnowledgeChunk[] {
  const sections = markdown.split(/\n(?=##\s+)/);
  return sections
    .map((block, index) => {
      const lines = block.trim().split('\n');
      const heading = lines[0]?.replace(/^#+\s*/, '').trim() || source;
      return {
        id: `${source}_sec_${index}`,
        source,
        title: heading,
        roleScope,
        content: block.trim()
      };
    })
    .filter((c) => c.content.length > 20);
}

export class ZoelKnowledgeRetriever {
  private chunks: KnowledgeChunk[] = [];

  constructor(private readonly knowledgeDir: string) {
    this.reload();
  }

  reload(): void {
    const loaded: KnowledgeChunk[] = [];
    const mdFiles: Array<{ file: string; scope: 'all' | 'student' | 'admin' }> = [
      { file: 'lms_overview.md', scope: 'all' },
      { file: 'student_guide.md', scope: 'student' },
      { file: 'admin_guide.md', scope: 'admin' },
      { file: 'assignments.md', scope: 'all' },
      { file: 'live_classes.md', scope: 'all' },
      { file: 'user_management.md', scope: 'admin' },
      { file: 'technical_support.md', scope: 'all' },
      { file: 'policies.md', scope: 'all' }
    ];

    for (const { file, scope } of mdFiles) {
      const fullPath = path.join(this.knowledgeDir, file);
      if (fs.existsSync(fullPath)) {
        const text = fs.readFileSync(fullPath, 'utf8');
        loaded.push(...splitMarkdownSections(text, file, scope));
      }
    }

    const faqPath = path.join(this.knowledgeDir, 'faq.json');
    if (fs.existsSync(faqPath)) {
      const faqs = JSON.parse(fs.readFileSync(faqPath, 'utf8')) as Array<{
        id: string;
        role: 'student' | 'admin';
        tags: string[];
        question: string;
        answer: string;
      }>;
      for (const item of faqs) {
        loaded.push({
          id: item.id,
          source: 'faq.json',
          title: `FAQ: ${item.question}`,
          roleScope: item.role,
          content: `Q: ${item.question}\nA: ${item.answer}\nKeywords: ${item.tags.join(', ')}`
        });
      }
    }

    const coursesPath = path.join(this.knowledgeDir, 'courses.json');
    if (fs.existsSync(coursesPath)) {
      const courseData = JSON.parse(fs.readFileSync(coursesPath, 'utf8')) as {
        lmsCourses?: Array<Record<string, unknown>>;
        learningPaths?: Array<Record<string, unknown>>;
        plannedCatalogTopicsFromAmiNotes?: string[];
        sapJouleFreeLearningPathFromAmiNotes?: { title: string; modules: string[] };
      };
      if (Array.isArray(courseData.lmsCourses)) {
        for (const c of courseData.lmsCourses) {
          loaded.push({
            id: String(c.id || 'course'),
            source: 'courses.json',
            title: `Course: ${String(c.title || '')}`,
            roleScope: 'all',
            content: JSON.stringify(c, null, 2)
          });
        }
      }
      if (courseData.sapJouleFreeLearningPathFromAmiNotes) {
        loaded.push({
          id: 'sap_joule_path',
          source: 'courses.json',
          title: courseData.sapJouleFreeLearningPathFromAmiNotes.title,
          roleScope: 'all',
          content: JSON.stringify(courseData.sapJouleFreeLearningPathFromAmiNotes, null, 2)
        });
      }
      if (Array.isArray(courseData.plannedCatalogTopicsFromAmiNotes)) {
        loaded.push({
          id: 'planned_topics',
          source: 'courses.json',
          title: 'AmIzent Planned Training Topics & Self-Learning Guides (AmiNotes)',
          roleScope: 'all',
          content: `Topics: ${courseData.plannedCatalogTopicsFromAmiNotes.join(', ')}`
        });
      }
    }

    this.chunks = loaded;
  }

  retrieve(query: string, role: ZoelRole, topK = 5): RetrievalResult {
    const tokens = normalizeAndExpandTokens(query);
    const allowedScopes = role === 'ADMIN' ? new Set(['all', 'admin', 'student']) : new Set(['all', 'student']);

    const scored = this.chunks
      .filter((chunk) => allowedScopes.has(chunk.roleScope))
      .map((chunk) => {
        const hayTitle = chunk.title.toLowerCase();
        const hayBody = chunk.content.toLowerCase();
        let score = 0;

        for (const tok of tokens) {
          if (hayTitle.includes(tok)) score += 4;
          const matches = hayBody.split(tok).length - 1;
          if (matches > 0) score += Math.min(matches, 4) * 1.5;
        }

        // Small boost for role-specific FAQ matches
        if (chunk.source === 'faq.json' && score > 0) score += 1.5;
        if (role === 'ADMIN' && chunk.roleScope === 'admin' && score > 0) score += 1;

        return { ...chunk, score };
      })
      .filter((c) => (c.score || 0) > 0)
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .slice(0, topK);

    const hasReliableMatch = scored.length > 0 && (scored[0].score || 0) >= 2.5;
    const formattedContext =
      scored.length > 0
        ? scored
            .map((c, i) => `[Doc ${i + 1} | ${c.source} | ${c.title}]\n${c.content}`)
            .join('\n\n---\n\n')
        : 'NO MATCHING DOCUMENTATION FOUND IN AMIZENT LMS KNOWLEDGE BASE.';

    return {
      chunks: scored,
      hasReliableMatch,
      formattedContext
    };
  }
}
