import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ZOEL_ROOT = path.resolve(__dirname, '../../zoel');
const KNOWLEDGE_DIR = path.join(ZOEL_ROOT, 'knowledge');
const SYSTEM_PROMPT_PATH = path.join(ZOEL_ROOT, 'ai', 'system_prompt.txt');

export const ALLOWED_LMS_ROLES = new Set([
  'public_visitor',
  'individual_learner',
  'corporate_learner',
  'instructor',
  'org_admin',
  'org_manager',
  'super_admin'
]);

export function resolveRoleGroup(role) {
  if (role === 'public_visitor' || role === 'individual_learner' || role === 'corporate_learner') {
    return 'student';
  }
  return 'admin';
}

const MULTILINGUAL_SYNONYMS = {
  kaise: ['how', 'steps'],
  kahan: ['where', 'find'],
  karu: ['submit', 'do'],
  karen: ['submit', 'do', 'join'],
  jama: ['submit', 'upload'],
  daalu: ['upload', 'submit'],
  bheju: ['submit', 'send'],
  jode: ['join'],
  judu: ['join'],
  'ज्वाइन': ['join'],
  'जुड़ें': ['join'],
  'लाइव': ['live'],
  'क्लास': ['class', 'classes'],
  'कक्षा': ['class', 'classes'],
  'असाइनमेंट': ['assignment', 'assignments'],
  'सबमिट': ['submit', 'upload'],
  'कोर्स': ['course', 'courses'],
  'लॉगिन': ['login', 'sign in'],
  'पासवर्ड': ['password', 'forgot'],
  'व्हाट्सएप': ['whatsapp', 'group'],
  'ग्रुप': ['group'],
  'सपोर्ट': ['support', 'help', 'ticket'],
  'अपलोड': ['upload', 'create'],
  'बनाएं': ['create', 'add'],
  'एडमिन': ['admin'],
  'छात्र': ['student', 'students'],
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

export function normalizeAndExpandTokens(query) {
  const rawTokens = String(query || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const expanded = new Set();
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

function splitMarkdownSections(markdown, source, roleScope) {
  return markdown
    .split(/\n(?=##\s+)/)
    .map((block, index) => {
      const firstLine = block.trim().split('\n')[0] || source;
      const heading = firstLine.replace(/^#+\s*/, '').trim();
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

function loadKnowledgeChunks() {
  const chunks = [];
  const mdFiles = [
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
    const fullPath = path.join(KNOWLEDGE_DIR, file);
    if (fs.existsSync(fullPath)) {
      const text = fs.readFileSync(fullPath, 'utf8');
      chunks.push(...splitMarkdownSections(text, file, scope));
    }
  }

  const faqPath = path.join(KNOWLEDGE_DIR, 'faq.json');
  if (fs.existsSync(faqPath)) {
    const faqs = JSON.parse(fs.readFileSync(faqPath, 'utf8'));
    for (const item of faqs) {
      chunks.push({
        id: item.id,
        source: 'faq.json',
        title: `FAQ: ${item.question}`,
        roleScope: item.role,
        content: `Q: ${item.question}\nA: ${item.answer}\nKeywords: ${(item.tags || []).join(', ')}`
      });
    }
  }

  const coursesPath = path.join(KNOWLEDGE_DIR, 'courses.json');
  if (fs.existsSync(coursesPath)) {
    const courseData = JSON.parse(fs.readFileSync(coursesPath, 'utf8'));
    for (const c of courseData.lmsCourses || []) {
      chunks.push({
        id: c.id,
        source: 'courses.json',
        title: `Course: ${c.title}`,
        roleScope: 'all',
        content: `Course ID: ${c.id}\nTitle: ${c.title}\nCategory: ${c.category}\nLevel: ${c.level}\nInstructor: ${c.instructor}\nDuration: ${c.durationHours} Hours (${c.totalLessons} Lessons)\nRating: ${c.rating || 4.9} (${c.reviewsCount || 300} reviews)\nPrice: ${c.isFree ? 'Free Tier' : `$${c.priceUSD}`}\nPreview Image: ${c.previewImage}\nWhatsApp Group: ${c.whatsappGroup?.groupName || ''} (${c.whatsappGroup?.inviteUrl || ''})\nLMS Direct Link: /#/lms (Explore Courses)\nUI Card Trigger: [COURSE_CARD:${c.id}]\n\nStep-by-Step Learning Process:\n1. Click "Explore Course in LMS" on the card to inspect syllabus modules & lesson previews.\n2. Review prerequisites and curriculum topics.\n3. Click "Enroll Now" to immediately add this track to your learner dashboard.\n4. Access video lectures, interactive lab sandboxes, and quizzes.\n5. Join the dedicated batch WhatsApp community for live mentor doubt-clearing sessions.`
      });
    }
    if (courseData.sapJouleFreeLearningPathFromAmiNotes) {
      chunks.push({
        id: 'sap_joule_path',
        source: 'courses.json',
        title: courseData.sapJouleFreeLearningPathFromAmiNotes.title,
        roleScope: 'all',
        content: JSON.stringify(courseData.sapJouleFreeLearningPathFromAmiNotes, null, 2)
      });
    }
    if (Array.isArray(courseData.plannedCatalogTopicsFromAmiNotes)) {
      chunks.push({
        id: 'planned_topics',
        source: 'courses.json',
        title: 'AmIzent Planned Training Topics & Self-Learning Guides (AmiNotes)',
        roleScope: 'all',
        content: `Topics: ${courseData.plannedCatalogTopicsFromAmiNotes.join(', ')}`
      });
    }
  }

  return chunks;
}

const KNOWLEDGE_CHUNKS = loadKnowledgeChunks();
const MASTER_PROMPT_TEMPLATE = fs.existsSync(SYSTEM_PROMPT_PATH)
  ? fs.readFileSync(SYSTEM_PROMPT_PATH, 'utf8')
  : 'You are ZOEL AI, the official AmIzent LMS Assistant.\n\nRETRIEVED KNOWLEDGE CONTEXT:\n{{RETRIEVED_CONTEXT}}';

export function retrieveKnowledge(query, roleGroup, topK = 5, memoryMatches = []) {
  const tokens = normalizeAndExpandTokens(query);
  const allowedScopes =
    roleGroup === 'admin' ? new Set(['all', 'admin', 'student']) : new Set(['all', 'student']);

  const docChunks = KNOWLEDGE_CHUNKS.filter((chunk) => allowedScopes.has(chunk.roleScope))
    .map((chunk) => {
      const hayTitle = chunk.title.toLowerCase();
      const hayBody = chunk.content.toLowerCase();
      let score = 0;

      for (const tok of tokens) {
        if (hayTitle.includes(tok)) score += 4;
        const matches = hayBody.split(tok).length - 1;
        if (matches > 0) score += Math.min(matches, 4) * 1.5;
      }

      if (chunk.source === 'faq.json' && score > 0) score += 1.5;
      if (roleGroup === 'admin' && chunk.roleScope === 'admin' && score > 0) score += 1;

      return { ...chunk, score };
    })
    .filter((c) => c.score > 0);

  const memChunks = (memoryMatches || []).map(({ item, score }) => ({
    id: item.id,
    source: `${item.category}:${item.sourceRef} (${item.verificationStatus})`,
    title: item.title,
    roleScope: item.roleGroup,
    content: item.question ? `Q: ${item.question}\nSolution: ${item.content}` : item.content,
    score
  }));

  const scored = [...memChunks, ...docChunks]
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  const hasReliableMatch = scored.length > 0 && scored[0].score >= 2.5;
  const formattedContext =
    scored.length > 0
      ? scored
          .map((c, i) => `[Doc ${i + 1} | ${c.source} | ${c.title}]\n${c.content}`)
          .join('\n\n---\n\n')
      : 'NO MATCHING DOCUMENTATION FOUND IN AMIZENT LMS KNOWLEDGE BASE.';

  return {
    tokens,
    chunks: scored,
    hasReliableMatch,
    formattedContext
  };
}

function getLanguageInstruction(languagePreference) {
  switch (languagePreference) {
    case 'en':
      return 'Respond in clear, friendly English.';
    case 'hi':
      return 'Respond in clear, polite Hindi (Devanagari script), keeping exact AmIzent LMS UI button/tab names recognizable in English.';
    case 'hinglish':
      return 'Respond in natural, friendly Hinglish (Hindi in Roman script + clear English LMS UI terms).';
    case 'auto':
    default:
      return 'Match the language of the user\'s latest message (English, Hindi Devanagari, or Hinglish).';
  }
}

export function buildSystemInstruction({
  roleGroup,
  specificRole,
  currentView,
  languagePreference = 'auto',
  userName,
  latestQuery = '',
  memoryMatches = []
}) {
  const isAdmin = roleGroup === 'admin';
  const roleLabelMap = {
    public_visitor: 'Website Visitor (Public Info Only)',
    individual_learner: 'Student (Individual Learner)',
    corporate_learner: 'Student (Corporate Learner)',
    instructor: 'Lead Instructor',
    org_admin: 'Organization Administrator',
    org_manager: 'Department Manager',
    super_admin: 'Super Administrator'
  };
  const roleLabel = roleLabelMap[specificRole] || (isAdmin ? 'Administrator' : 'Student');
  const retrieval = retrieveKnowledge(latestQuery, roleGroup, 5, memoryMatches);

  const basePrompt = MASTER_PROMPT_TEMPLATE.replace(
    '{{ROLE_GROUP}}',
    isAdmin ? 'ADMIN' : 'STUDENT'
  )
    .replace('{{ROLE_LABEL}}', roleLabel)
    .replace('{{CURRENT_VIEW}}', currentView || 'overview')
    .replace('{{RETRIEVED_CONTEXT}}', retrieval.formattedContext);

  const extraDirectives = [
    `USER FIRST NAME: ${userName ? userName.split(' ')[0] : 'Learner'}`,
    `LANGUAGE INSTRUCTION: ${getLanguageInstruction(languagePreference)}`,
    `RETRIEVAL CONFIDENCE: ${retrieval.hasReliableMatch ? 'HIGH' : 'LOW (No strong match in knowledge base — if the user is asking about an undocumented LMS feature or missing Google Doc/Sheet record, admit it honestly and refer to human support rather than guessing.)'}`
  ].join('\n');

  return {
    systemInstruction: `${basePrompt}\n\n${extraDirectives}`,
    retrieval
  };
}
