/**
 * Zero-API-cost Intelligent Query Router, Response Cache, Conversation Summarizer,
 * and Token Optimization Telemetry for ZOEL AI.
 */

const AMBIGUOUS_PATTERNS = new Set([
  'error', 'issue', 'problem', 'bug', 'not working', 'working nahi', 'kaam nahi kar raha'
]);

const COMPLEX_MARKERS = [
  'why', 'compare', 'difference', 'troubleshoot', 'explain in detail', 'step by step for',
  'error code', 'not loading', 'failed', 'debug', 'architecture', 'summarize', 'summary'
];

export class ZoelQueryRouter {
  constructor() {
    this.cache = new Map(); // key -> { value, expiresAt }
    this.inFlight = new Map(); // key -> Promise
    this.maxCacheEntries = 200;
    this.cacheTtlMs = 15 * 60 * 1000;

    this.metrics = {
      totalRequests: 0,
      apiCalls: 0,
      cacheHits: 0,
      localMemoryHits: 0,
      localKnowledgeHits: 0,
      clarificationHits: 0,
      localWebLlmHints: 0,
      inputTokens: 0,
      outputTokens: 0
    };
  }

  normalizeQueryKey(query) {
    return String(query || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  getCacheKey({ query, roleGroup, userId, languagePreference }) {
    return `${roleGroup}:${userId}:${languagePreference}:${this.normalizeQueryKey(query)}`;
  }

  invalidateCache() {
    this.cache.clear();
  }

  getCached(key) {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.value;
  }

  setCached(key, value) {
    if (this.cache.size >= this.maxCacheEntries) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey) this.cache.delete(oldestKey);
    }
    this.cache.set(key, { value, expiresAt: Date.now() + this.cacheTtlMs });
  }

  /**
   * Compresses older conversation turns beyond the latest 4 messages
   * so Gemini input tokens remain minimal.
   */
  summarizeConversation(messages) {
    if (!Array.isArray(messages) || messages.length <= 4) {
      return messages;
    }
    const older = messages.slice(0, messages.length - 4);
    const recent = messages.slice(-4);
    const summaryPoints = older
      .filter((m) => m.role === 'user')
      .map((m) => m.content.slice(0, 80).replace(/\s+/g, ' '))
      .join(' | ');

    if (!summaryPoints) return recent;
    return [
      {
        role: 'user',
        content: `[Earlier conversation topics: ${summaryPoints}]`
      },
      ...recent
    ];
  }

  needsClarification(query, tokens) {
    const normalized = this.normalizeQueryKey(query);
    if (!normalized) return true;
    if (AMBIGUOUS_PATTERNS.has(normalized)) return true;
    return false;
  }

  matchGreeting(query, languagePreference, roleGroup) {
    const q = String(query || '').toLowerCase().trim().replace(/[!?.,;]/g, '');
    const GREETINGS = new Set([
      'hi', 'hello', 'hey', 'hey zoel', 'hi zoel', 'hello zoel', 'namaste',
      'good morning', 'good afternoon', 'good evening', 'kaise ho', 'kya hal hai',
      'kaisa hai', 'hii', 'hiii', 'heyy', 'hola', 'start', 'help me get started',
      'who are you', 'what can you do'
    ]);

    if (!GREETINGS.has(q) && !/^(hi|hello|hey)\s+(zoel|there|amizent)?$/i.test(q)) {
      return null;
    }

    if (languagePreference === 'hi' || q === 'namaste') {
      return 'नमस्ते! 🙏 मैं **ZOEL AI** हूँ — AmIzent LMS का आपका पर्सनल लर्निंग असिस्टेंट।\n\nमैं आपकी किस प्रकार सहायता कर सकता हूँ?\n- 📚 **कोर्सेस**: AI Agents, SAP S/4HANA, Cloud Security के बारे में पूछें।\n- 🎓 **असाइनमेंट्स**: प्रोजेक्ट्स और क्विज़ सबमिशन में स्टेप-बाय-स्टेप गाइडेंस लें।\n- 📹 **लाइव क्लासेज व WhatsApp**: शेड्यूल और जॉइनिंग लिंक्स प्राप्त करें।\n\nआप क्या जानना चाहते हैं?';
    }

    if (languagePreference === 'hinglish' || q.includes('kaise') || q.includes('kya hal')) {
      return 'Hello! 👋 Main **ZOEL AI** hoon — AmIzent LMS ka aapka intelligent learning companion.\n\nMai aapki help karne ke liye taiyaar hoon! Aap mujhse pooch sakte hain:\n- 📚 **Courses**: AI Agents, SAP S/4HANA, ya Cloud Security tracks ke syllabus & links\n- 🎓 **Assignments & Labs**: Submission process aur lab sandboxes ki jankari\n- 📹 **Live Classes**: Class schedules aur official batch WhatsApp groups\n\nAap kis cheez ke baare me poochna chahte hain?';
    }

    return roleGroup === 'admin'
      ? 'Hello! 👋 I am **ZOEL AI**, your AmIzent LMS administrative assistant.\n\nHere is how I can assist you today:\n- 📚 **Courses**: Course management, curriculum modules, and publishing\n- 👥 **Students & Enrollments**: Student rosters and access permissions\n- 📹 **Live Classes & WhatsApp**: Scheduling sessions and managing group links\n\nWhat would you like to work on?'
      : 'Hello! 👋 I am **ZOEL AI**, your intelligent learning assistant for AmIzent LMS.\n\nHere are a few things I can help you with right away:\n- 📚 **Courses & Tracks**: Explore Autonomous AI Agents, SAP S/4HANA, and Cloud Security\n- 🎓 **Assignments & Labs**: Step-by-step submission guides and sandbox access\n- 📹 **Live Classes & WhatsApp**: Cohort schedules and batch WhatsApp links\n\nHow can I help you today?';
  }

  matchCourseQuery(query) {
    const q = String(query || '').toLowerCase();

    // Specific Course Matches
    if (
      q.includes('ai agent') ||
      q.includes('autonomous') ||
      q.includes('multi agent') ||
      q.includes('langgraph') ||
      q.includes('course_ai_agents') ||
      (q.includes('ai') && q.includes('course'))
    ) {
      return {
        courseId: 'course_ai_agents',
        title: 'Autonomous Enterprise AI & Multi-Agent Systems',
        reply: `Here are the details for **Autonomous Enterprise AI & Multi-Agent Systems**:\n\n[COURSE_CARD:course_ai_agents]\n\n**Step-by-Step Learning Process:**\n1. **Explore Curriculum** — Click **Explore Course in LMS** on the card above to inspect lesson modules & video previews.\n2. **Review Prerequisites** — Check eligibility, LangGraph fundamentals, and target skill outcomes.\n3. **Instant Enrollment** — Click **Enroll Now** to add the course to your learner dashboard.\n4. **Hands-On Practice** — Complete video modules and cloud sandbox lab exercises.\n5. **Cohort Mentorship** — Click **Join Batch WhatsApp** to connect with Dr. Elena Rostova and fellow learners for live doubt-solving.`
      };
    }

    if (
      q.includes('sap') ||
      q.includes('s4hana') ||
      q.includes('clean core') ||
      q.includes('btp') ||
      q.includes('course_sap_s4hana')
    ) {
      return {
        courseId: 'course_sap_s4hana',
        title: 'SAP S/4HANA Clean-Core Modernization & BTP',
        reply: `Here are the details for **SAP S/4HANA Clean-Core Modernization & BTP**:\n\n[COURSE_CARD:course_sap_s4hana]\n\n**Step-by-Step Learning Process:**\n1. **Explore Curriculum** — Click **Explore Course in LMS** to review SAP BTP side-by-side architecture and clean-core guidelines.\n2. **Review Prerequisites** — Check ERP fundamentals and target enterprise learning outcomes.\n3. **Instant Enrollment** — Click **Enroll Now** to access cloud lab environments and tenant sandboxes.\n4. **Hands-On Practice** — Complete hands-on BTP exercises and capstone modernization project.\n5. **Cohort Mentorship** — Click **Join Batch WhatsApp** to collaborate with global enterprise SAP architects.`
      };
    }

    if (
      q.includes('cloud security') ||
      q.includes('zero trust') ||
      q.includes('devsecops') ||
      q.includes('course_cloud_security') ||
      (q.includes('security') && q.includes('course'))
    ) {
      return {
        courseId: 'course_cloud_security',
        title: 'Multi-Cloud Zero-Trust Architecture & Threat Modeling',
        reply: `Here are the details for **Multi-Cloud Zero-Trust Architecture & Threat Modeling**:\n\n[COURSE_CARD:course_cloud_security]\n\n**Step-by-Step Learning Process:**\n1. **Explore Curriculum** — Click **Explore Course in LMS** to preview multi-cloud threat modeling and IAM labs.\n2. **Check Prerequisites** — Review basic cloud infrastructure and container security concepts.\n3. **Instant Enrollment** — Click **Enroll Now** to unlock your hands-on cloud security sandbox.\n4. **Hands-On Practice** — Complete automated security drills and earn your Zero-Trust Pass credential.\n5. **Cohort Mentorship** — Click **Join Batch WhatsApp** for live peer reviews and instructor guidance.`
      };
    }

    if (
      q.includes('clixie') ||
      q.includes('interactive web') ||
      q.includes('free course') ||
      q.includes('free tier') ||
      q.includes('course_clixie_interactive')
    ) {
      return {
        courseId: 'course_clixie_interactive',
        title: 'Clixie-Grade Interactive AI Learning Engineering',
        reply: `Here are the details for **Clixie-Grade Interactive AI Learning Engineering (₹0 Free Tier)**:\n\n[COURSE_CARD:course_clixie_interactive]\n\n**Step-by-Step Learning Process:**\n1. **Explore Curriculum** — Click **Explore Course in LMS** to inspect the interactive video & frontend syllabus.\n2. **Zero Cost Access** — This course is 100% free under the AmIzent foundational tier.\n3. **Instant Enrollment** — Click **Start Learning** to immediately add it to your dashboard.\n4. **Build Capstones** — Complete TypeScript video overlay widgets and analytics modules.\n5. **Developer Community** — Click **Join Batch WhatsApp** to share your builds with peer developers.`
      };
    }

    if (
      q.includes('live class') ||
      q.includes('live masterclass') ||
      q.includes('live genai') ||
      q.includes('live cohort') ||
      q.includes('course_live_genai')
    ) {
      return {
        courseId: 'course_live_genai',
        title: 'Live Masterclass: Generative AI Agents in Production',
        reply: `Here are the details for **Live Masterclass: Generative AI Agents in Production**:\n\n[COURSE_CARD:course_live_genai]\n\n**Step-by-Step Learning Process:**\n1. **Explore Curriculum** — Click **Explore Course in LMS** to check live weekend cohort timings and agenda.\n2. **Check Seat Limits** — Cohorts are capped to ensure interactive Q&A quality.\n3. **Instant Enrollment** — Click **Enroll Now** to get your calendar invite and live classroom link.\n4. **Attend Live Sessions** — Join synchronous weekend coding sessions with Dr. Elena Rostova.\n5. **VIP WhatsApp** — Click **Join Batch WhatsApp** for post-session code repos and session recordings.`
      };
    }

    if (
      q.includes('abap') ||
      q.includes('clean abap') ||
      q.includes('rap') ||
      q.includes('course_clean_abap')
    ) {
      return {
        courseId: 'course_clean_abap',
        title: 'Modern Clean ABAP Cloud & BTP Extensibility',
        reply: `Here are the details for **Modern Clean ABAP Cloud & BTP Extensibility**:\n\n[COURSE_CARD:course_clean_abap]\n\n**Step-by-Step Learning Process:**\n1. **Explore Curriculum** — Click **Explore Course in LMS** to inspect ABAP Cloud modules and RAP code samples.\n2. **Check Prerequisites** — Verify your ABAP/OOP experience and SAP cloud tools setup.\n3. **Instant Enrollment** — Click **Enroll Now** to access cloud sandbox instances.\n4. **Build RAP Services** — Complete the modernization exercises and capstone implementation.\n5. **Cohort Community** — Click **Join Batch WhatsApp** for expert doubt-solving and peer guidance.`
      };
    }

    // Generic Course Catalog inquiries
    if (
      q.includes('course') ||
      q.includes('courses') ||
      q.includes('catalog') ||
      q.includes('curriculum') ||
      q.includes('all courses') ||
      q.includes('list of courses') ||
      q.includes('kya kya courses') ||
      q.includes('courses batao') ||
      q.includes('kya sikhate ho') ||
      q.includes('learning tracks') ||
      q.includes('explore courses')
    ) {
      return {
        catalog: true,
        title: 'AmIzent LMS Course Catalog',
        reply: `Here are the top enterprise and foundational courses available on AmIzent LMS:\n\n[COURSE_CARD:course_ai_agents]\n\n[COURSE_CARD:course_sap_s4hana]\n\n[COURSE_CARD:course_clixie_interactive]\n\n**Step-by-Step Enrollment & Learning Process:**\n1. **Explore Courses** — Click **Explore Course in LMS** on any course card to review the full curriculum.\n2. **Review Prerequisites** — Check eligibility, duration, and target Skill IQ outcomes.\n3. **Instant Enrollment** — Click **Enroll Now** (or **Start Learning** for free tier) to bind it to your learner dashboard.\n4. **Hands-On Practice** — Watch HD video lectures, practice in cloud sandboxes, and submit assignments.\n5. **Cohort WhatsApp Groups** — Click **Join Batch WhatsApp** on each course card to connect with mentors and peers for live doubt-solving.`
      };
    }

    return null;
  }

  isNonEnglishOrComplex(query, languagePreference) {
    if (languagePreference === 'hi' || languagePreference === 'hinglish') return true;
    if (/[^\x00-\x7F]/.test(query)) return true; // Devanagari / non-ASCII script
    const lower = query.toLowerCase();
    if (/\b(kaise|kahan|karu|karen|mera|meri|batao|samjhao|kyu|nahi)\b/.test(lower)) return true;
    if (COMPLEX_MARKERS.some((marker) => lower.includes(marker))) return true;
    return false;
  }

  /**
   * Deterministic zero-LLM router:
   * 1. Clarification check
   * 2. Cache check
   * 3. Verified Long-Term Memory direct match
   * 4. High-confidence FAQ / Local Knowledge direct match (for simple English factual queries)
   * 5. Otherwise -> Gemini (or Local WebLLM if client handles it)
   */
  routeQuery({
    query,
    tokens,
    roleGroup,
    userId,
    languagePreference,
    memoryMatches,
    retrieval,
    preferLocalOnly = false
  }) {
    this.metrics.totalRequests += 1;

    // 1. Warm Greeting Handling
    const greetingReply = this.matchGreeting(query, languagePreference, roleGroup);
    if (greetingReply) {
      return {
        route: 'greeting',
        directReply: greetingReply,
        sourcesUsed: []
      };
    }

    // 2. Ambiguity check (only for genuinely blank or uninformative single-word errors)
    if (this.needsClarification(query, tokens)) {
      this.metrics.clarificationHits += 1;
      const clarificationReply =
        roleGroup === 'admin'
          ? 'Could you share a bit more detail? For example, are you asking about **uploading a course**, **scheduling a live class**, **managing WhatsApp groups**, or **student enrollments**?'
          : 'Could you share a little more detail so I can help right away? For example, are you asking about **accessing courses**, **submitting an assignment**, **joining a live class**, **login trouble**, or a **WhatsApp group link**?';
      return {
        route: 'clarification',
        directReply: clarificationReply,
        sourcesUsed: []
      };
    }

    const cacheKey = this.getCacheKey({ query, roleGroup, userId, languagePreference });
    const cached = this.getCached(cacheKey);
    if (cached) {
      this.metrics.cacheHits += 1;
      return {
        route: 'cache_hit',
        directReply: cached.reply,
        sourcesUsed: cached.sourcesUsed || [],
        cached: true
      };
    }

    // 3. Direct Course Catalog & Course Guidance with Rich Visual Card
    const courseMatch = this.matchCourseQuery(query);
    if (courseMatch) {
      this.metrics.localKnowledgeHits += 1;
      this.setCached(cacheKey, { reply: courseMatch.reply, sourcesUsed: ['courses.json'] });
      return {
        route: 'local_knowledge',
        directReply: courseMatch.reply,
        sourcesUsed: ['courses.json']
      };
    }

    const nonEnglishOrComplex = this.isNonEnglishOrComplex(query, languagePreference);

    // 4. Priority 3: High-confidence verified Long-Term Memory hit
    const topMem = memoryMatches?.[0];
    if (
      topMem &&
      topMem.item.verificationStatus === 'verified' &&
      topMem.score >= 8.0 &&
      !nonEnglishOrComplex
    ) {
      this.metrics.localMemoryHits += 1;
      const reply = `${topMem.item.content}\n\n*(Retrieved from verified ZOEL memory: ${topMem.item.sourceRef})*`;
      const result = {
        route: 'verified_memory',
        directReply: reply,
        sourcesUsed: [`memory:${topMem.item.sourceRef}`]
      };
      this.setCached(cacheKey, { reply: result.directReply, sourcesUsed: result.sourcesUsed });
      return result;
    }

    if (preferLocalOnly) {
      this.metrics.localWebLlmHints += 1;
    }

    // 5. Send to Gemini with full RAG knowledge context!
    return {
      route: 'gemini',
      cacheKey,
      directReply: null,
      sourcesUsed: retrieval?.chunks?.map((c) => c.source) || []
    };
  }

  recordGeminiUsage(usageMetadata) {
    this.metrics.apiCalls += 1;
    if (usageMetadata) {
      this.metrics.inputTokens += Number(usageMetadata.promptTokenCount || 0);
      this.metrics.outputTokens += Number(usageMetadata.candidatesTokenCount || 0);
    }
  }

  getMetricsSnapshot() {
    const estimatedCallsSaved =
      this.metrics.cacheHits +
      this.metrics.localMemoryHits +
      this.metrics.localKnowledgeHits +
      this.metrics.clarificationHits +
      this.metrics.localWebLlmHints;

    return {
      ...this.metrics,
      estimatedCallsSaved,
      cacheSize: this.cache.size
    };
  }
}
