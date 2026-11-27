import { 
  LmsUser, 
  LmsCourse, 
  LmsEnrollment, 
  LmsCertificate, 
  LmsLiveClass, 
  LmsAssessment, 
  LmsAssignment, 
  LmsOrganization, 
  LmsDepartment,
  LmsNotification,
  LmsLearningPath,
  LmsCalendarEvent,
  LmsAchievement,
  LmsDiscussion,
  LmsUserProfileData,
  LmsUserSettingsData,
  LmsWhatsAppGroup,
  LmsAdminActivity,
  LmsBatch,
  LmsOrder,
  LmsInvoice,
  LmsRefundRequest
} from '../types/lmsTypes';

export const INITIAL_USERS: LmsUser[] = [
  {
    id: 'user_learner_ind',
    name: 'Jason Jones',
    email: 'jason.jones@amizent.com',
    role: 'individual_learner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    skillIq: 284,
    totalHoursLearned: 48.5,
    completedLabs: 34,
    certificatesCount: 4,
    enrolledCourseIds: ['course_ai_agents', 'course_cloud_security', 'course_sap_s4hana'],
    completedCourseIds: ['course_clixie_interactive'],
    walletBalanceUSD: 24093.00,
    joinedDate: 'Jan 2026'
  },
  {
    id: 'user_learner_corp',
    name: 'Sophia Chen',
    email: 'sophia.chen@apexglobal.com',
    role: 'corporate_learner',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    organizationId: 'org_apex_global',
    organizationName: 'Apex Global Enterprises',
    departmentId: 'dept_cloud_infra',
    departmentName: 'Cloud & Infrastructure Services',
    skillIq: 268,
    totalHoursLearned: 62.0,
    completedLabs: 42,
    certificatesCount: 5,
    enrolledCourseIds: ['course_sap_s4hana', 'course_cloud_security'],
    completedCourseIds: ['course_ai_agents'],
    walletBalanceUSD: 12500.00,
    joinedDate: 'Feb 2026'
  },
  {
    id: 'user_instructor',
    name: 'Dr. Elena Rostova',
    email: 'elena.rostova@amizent.com',
    role: 'instructor',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    skillIq: 298,
    totalHoursLearned: 180.0,
    completedLabs: 120,
    certificatesCount: 12,
    enrolledCourseIds: [],
    completedCourseIds: [],
    createdCourseIds: ['course_ai_agents', 'course_live_genai'],
    joinedDate: 'Aug 2025'
  },
  {
    id: 'user_org_admin',
    name: 'Marcus Thorne',
    email: 'm.thorne@apexglobal.com',
    role: 'org_admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    organizationId: 'org_apex_global',
    organizationName: 'Apex Global Enterprises',
    skillIq: 275,
    totalHoursLearned: 35.0,
    completedLabs: 18,
    certificatesCount: 3,
    enrolledCourseIds: ['course_sap_s4hana'],
    completedCourseIds: [],
    joinedDate: 'Sep 2025'
  },
  {
    id: 'user_org_manager',
    name: 'Sarah Jenkins',
    email: 'sarah.j@apexglobal.com',
    role: 'org_manager',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    organizationId: 'org_apex_global',
    organizationName: 'Apex Global Enterprises',
    departmentId: 'dept_cloud_infra',
    departmentName: 'Cloud & Infrastructure Services',
    skillIq: 280,
    totalHoursLearned: 44.0,
    completedLabs: 26,
    certificatesCount: 4,
    enrolledCourseIds: ['course_cloud_security'],
    completedCourseIds: [],
    joinedDate: 'Oct 2025'
  },
  {
    id: 'user_super_admin',
    name: 'Dr. Alistair Vance',
    email: 'admin@amizent.com',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    skillIq: 300,
    totalHoursLearned: 320.0,
    completedLabs: 210,
    certificatesCount: 18,
    enrolledCourseIds: [],
    completedCourseIds: [],
    joinedDate: 'Jun 2025'
  }
];

export const INITIAL_COURSES: LmsCourse[] = [
  {
    "id": "course_ai_agents",
    "title": "AI Engineering and Forward Deployed Engineering",
    "category": "Artificial Intelligence",
    "format": "blended",
    "level": "Advanced",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 36,
    "totalLessons": 35,
    "rating": 4.95,
    "reviewsCount": 370,
    "enrolledCount": 1293,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    "badge": "Flagship AI Program",
    "shortDescription": "This course builds the skills of an AI engineer and a forward deployed engineer (FDE). Modules 1-4 cover the engineering: LLM APIs, RAG, agents with MCP, evals, guardrails, security and operations. Module 5 covers the FD...",
    "description": "This course builds the skills of an AI engineer and a forward deployed engineer (FDE). Modules 1-4 cover the engineering: LLM APIs, RAG, agents with MCP, evals, guardrails, security and operations. Module 5 covers the FDE role: working inside a customer's organisation to turn an AI idea into a deployed system people use. One customer-support automation project runs through all five modules.",
    "learningOutcomes": [
      "Call major LLM APIs and choose models by quality, speed and cost",
      "Produce reliable structured output and tool calls",
      "Control latency and cost in real applications",
      "Build a retrieval pipeline from documents to grounded answers",
      "Improve retrieval quality with hybrid search and reranking",
      "Design context and memory for long conversations",
      "Design tools and agent loops that behave predictably",
      "Build and connect MCP servers to agents and AI apps"
    ],
    "whatYouWillLearn": [
      "Call major LLM APIs and choose models by quality, speed and cost",
      "Produce reliable structured output and tool calls",
      "Control latency and cost in real applications",
      "Build a retrieval pipeline from documents to grounded answers",
      "Improve retrieval quality with hybrid search and reranking",
      "Design context and memory for long conversations",
      "Design tools and agent loops that behave predictably",
      "Build and connect MCP servers to agents and AI apps"
    ],
    "skillsDeveloped": [
      "The AI application stack",
      "Model selection",
      "RAG architecture",
      "Document processing",
      "Agent fundamentals",
      "Tool design",
      "Evaluation design",
      "Evals in CI",
      "The FDE role",
      "Discovery and problem framing"
    ],
    "whoShouldJoin": [
      "Working professionals software, data or ML engineers moving into applied AI.",
      "Job seekers targeting AI engineer, applied AI or forward deployed engineer roles.",
      "Consultants and solutions engineers who want to build and deploy AI for clients."
    ],
    "requirements": [
      "Solid Python (or TypeScript), Git and GitHub, API keys for at least two LLM providers, and Docker. Basic cloud knowledge (AWS, Azure or Google Cloud) helps in Module 4."
    ],
    "modules": [
      {
        "id": "mod_course_ai_agents_1",
        "title": "Module 1: AI Engineering Foundations",
        "duration": "6h 30m",
        "description": "Build reliable LLM features in code: the right model, clean API calls, structured output and control over cost.",
        "lessons": [
          {
            "id": "les_course_ai_agents_1_1",
            "title": "1.1 The AI application stack",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Models, prompts, context, tools, data, evaluation and deployment: how they fit together.",
            "description": "Models, prompts, context, tools, data, evaluation and deployment: how they fit together.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_1_2",
            "title": "1.2 Model selection",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Claude, GPT, Gemini and open-weight models; benchmarks vs your own tests.",
            "description": "Claude, GPT, Gemini and open-weight models; benchmarks vs your own tests.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_1_3",
            "title": "1.3 APIs and SDKs",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "notes",
            "summary": "Messages/Responses APIs, streaming, retries, rate limits and multi-provider design.",
            "description": "Messages/Responses APIs, streaming, retries, rate limits and multi-provider design.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_1_4",
            "title": "1.4 Structured output",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "JSON schemas, validation (Pydantic/Zod) and recovering from bad outputs.",
            "description": "JSON schemas, validation (Pydantic/Zod) and recovering from bad outputs.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_1_5",
            "title": "1.5 Prompt and context engineering",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "System prompts, examples, XML-style structure and what to put in context.",
            "description": "System prompts, examples, XML-style structure and what to put in context.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_1_6",
            "title": "1.6 Cost and latency",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Token budgets, prompt caching, batching, smaller models and response streaming.",
            "description": "Token budgets, prompt caching, batching, smaller models and response streaming.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Model-agnostic LLM client Goal: Write code that works with more than one provider. Create a Python project with keys for two providers in environment variables.",
            "description": "Hands-On Labs LAB 1.1  Model-agnostic LLM client Goal: Write code that works with more than one provider. Create a Python project with keys for two providers in environment variables.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_ai_agents_2",
        "title": "Module 2: RAG and Context Engineering",
        "duration": "6h 30m",
        "description": "Ground AI in company knowledge so answers are accurate, current and cited.",
        "lessons": [
          {
            "id": "les_course_ai_agents_2_1",
            "title": "2.1 RAG architecture",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Ingest, chunk, embed, store, retrieve, generate; when RAG is and is not the answer.",
            "description": "Ingest, chunk, embed, store, retrieve, generate; when RAG is and is not the answer.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_2_2",
            "title": "2.2 Document processing",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Parsing PDFs, tables and slides; chunking strategies and metadata.",
            "description": "Parsing PDFs, tables and slides; chunking strategies and metadata.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_2_3",
            "title": "2.3 Embeddings and vector stores",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "notes",
            "summary": "Embedding models; pgvector, managed vector databases and platform search.",
            "description": "Embedding models; pgvector, managed vector databases and platform search.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_2_4",
            "title": "2.4 Better retrieval",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Hybrid (keyword + vector) search, reranking, query rewriting and filters.",
            "description": "Hybrid (keyword + vector) search, reranking, query rewriting and filters.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_2_5",
            "title": "2.5 Citations and trust",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Answer only from sources, cite them, and say 'I don't know' when needed.",
            "description": "Answer only from sources, cite them, and say 'I don't know' when needed.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_2_6",
            "title": "2.6 Context and memory",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Context window limits, summarisation, long-term memory and per-user context.",
            "description": "Context window limits, summarisation, long-term memory and per-user context.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  RAG with citations Goal: Answer questions from a document set. Collect 20 policy or product documents; parse and chunk them with metadata.",
            "description": "Hands-On Labs LAB 2.1  RAG with citations Goal: Answer questions from a document set. Collect 20 policy or product documents; parse and chunk them with metadata.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_ai_agents_3",
        "title": "Module 3: Agents, Tools and MCP",
        "duration": "6h 30m",
        "description": "Build agents that plan, use tools and take actions across real systems, with people in control.",
        "lessons": [
          {
            "id": "les_course_ai_agents_3_1",
            "title": "3.1 Agent fundamentals",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "The agent loop: plan, call tools, observe, repeat; when a workflow beats an agent.",
            "description": "The agent loop: plan, call tools, observe, repeat; when a workflow beats an agent.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_3_2",
            "title": "3.2 Tool design",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Clear names and descriptions, narrow permissions, idempotent actions and error messages.",
            "description": "Clear names and descriptions, narrow permissions, idempotent actions and error messages.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_3_3",
            "title": "3.3 Model Context Protocol (MCP)",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "notes",
            "summary": "Servers, clients, tools and resources; connecting agents to enterprise systems.",
            "description": "Servers, clients, tools and resources; connecting agents to enterprise systems.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_3_4",
            "title": "3.4 Agent frameworks",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Claude Agent SDK, OpenAI Agents SDK and LangGraph: what each is good at.",
            "description": "Claude Agent SDK, OpenAI Agents SDK and LangGraph: what each is good at.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_3_5",
            "title": "3.5 Multi-agent and workflows",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Orchestrator and specialist agents, handoffs, state and long-running tasks.",
            "description": "Orchestrator and specialist agents, handoffs, state and long-running tasks.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_3_6",
            "title": "3.6 Human in the loop",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Approval steps for risky actions, escalation and audit trails.",
            "description": "Approval steps for risky actions, escalation and audit trails.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_3_lab",
            "title": "3.7 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  MCP server and agent Goal: Connect an agent to a business system. Build an MCP server with 3 tools for a mock CRM (search, get, update).",
            "description": "Hands-On Labs LAB 3.1  MCP server and agent Goal: Connect an agent to a business system. Build an MCP server with 3 tools for a mock CRM (search, get, update).",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_ai_agents_4",
        "title": "Module 4: Evals, Guardrails, Security and LLMOps",
        "duration": "6h 30m",
        "description": "Prove AI systems work, keep them safe, and run them reliably in production.",
        "lessons": [
          {
            "id": "les_course_ai_agents_4_1",
            "title": "4.1 Evaluation design",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Test sets from real cases, success criteria, code checks and LLM-as-judge scoring.",
            "description": "Test sets from real cases, success criteria, code checks and LLM-as-judge scoring.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_4_2",
            "title": "4.2 Evals in CI",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Regression tests on every prompt, model or code change; quality gates before release.",
            "description": "Regression tests on every prompt, model or code change; quality gates before release.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_4_3",
            "title": "4.3 Observability",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "notes",
            "summary": "Tracing with OpenTelemetry-based tools, logging prompts and tool calls, user feedback.",
            "description": "Tracing with OpenTelemetry-based tools, logging prompts and tool calls, user feedback.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_4_4",
            "title": "4.4 Guardrails",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Input and output checks: PII, toxicity, topic limits and schema enforcement.",
            "description": "Input and output checks: PII, toxicity, topic limits and schema enforcement.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_4_5",
            "title": "4.5 AI security",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "OWASP Top 10 for LLMs: prompt injection, excessive agency, data leakage, least privilege.",
            "description": "OWASP Top 10 for LLMs: prompt injection, excessive agency, data leakage, least privilege.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_4_6",
            "title": "4.6 Deployment and operations",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Containers, serverless, secrets, rate limits, fallbacks, cost dashboards and alerts.",
            "description": "Containers, serverless, secrets, rate limits, fallbacks, cost dashboards and alerts.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Eval harness in CI Goal: Stop quality regressions before release. Turn your Lab 2.1 test set into an automated eval script.",
            "description": "Hands-On Labs LAB 4.1  Eval harness in CI Goal: Stop quality regressions before release. Turn your Lab 2.1 test set into an automated eval script.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_ai_agents_5",
        "title": "Module 5: Forward Deployed Engineering in Practice",
        "duration": "6h 30m",
        "description": "Work inside customer organisations to turn AI ideas into deployed systems that people actually use.",
        "lessons": [
          {
            "id": "les_course_ai_agents_5_1",
            "title": "5.1 The FDE role",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Engineer, consultant and product partner in one; how FDE differs from SWE and solutions engineering.",
            "description": "Engineer, consultant and product partner in one; how FDE differs from SWE and solutions engineering.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_5_2",
            "title": "5.2 Discovery and problem framing",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Interview users, map the workflow and data, define success metrics before building.",
            "description": "Interview users, map the workflow and data, define success metrics before building.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_5_3",
            "title": "5.3 Prototype to production",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "notes",
            "summary": "Fast prototypes, scoped pilots, production readiness reviews and rollout plans.",
            "description": "Fast prototypes, scoped pilots, production readiness reviews and rollout plans.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_5_4",
            "title": "5.4 Enterprise environments",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "SSO, VPC and on-premise limits, security reviews, data access and compliance.",
            "description": "SSO, VPC and on-premise limits, security reviews, data access and compliance.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_5_5",
            "title": "5.5 Stakeholders and demos",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Executive updates, live demos, managing expectations and saying no to scope creep.",
            "description": "Executive updates, live demos, managing expectations and saying no to scope creep.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_5_6",
            "title": "5.6 Value and handover",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "notesUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "video",
            "summary": "Measure adoption and ROI, write runbooks, train the customer and feed lessons back to product.",
            "description": "Measure adoption and ROI, write runbooks, train the customer and feed lessons back to product.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_ai_agents_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  Discovery to prototype sprint Goal: Solve a realistic customer case end to end. Receive a case brief (e.g. insurance claims backlog); run a mock discovery interview.",
            "description": "Hands-On Labs LAB 5.1  Discovery to prototype sprint Goal: Solve a realistic customer case end to end. Receive a case brief (e.g. insurance claims backlog); run a mock discovery interview.",
            "resources": [
              {
                "name": "AI Engineering and Forward Deployed Engineering Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/AI_Engineering_Forward_Deployed_Engineering_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "AI Engineering",
      "FDE",
      "LLM APIs",
      "RAG",
      "Agents",
      "MCP",
      "LLMOps"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_databricks_genai",
    "title": "Data Engineering and Generative AI on Databricks",
    "category": "Data Engineering & AI",
    "format": "blended",
    "level": "Advanced",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 35,
    "totalLessons": 35,
    "rating": 4.95,
    "reviewsCount": 347,
    "enrolledCount": 1596,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    "badge": "Industry Certified",
    "shortDescription": "This course takes you from the Databricks basics to production data pipelines and AI applications. You will build one end-to-end project across all five modules: ingest raw sales and support data, refine it through bronz...",
    "description": "This course takes you from the Databricks basics to production data pipelines and AI applications. You will build one end-to-end project across all five modules: ingest raw sales and support data, refine it through bronze, silver and gold layers, govern it with Unity Catalog, and use it to power dashboards, a RAG assistant and an AI agent. Each module is one focused session covering the features most used in real-time projects, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Navigate the workspace and pick the right compute for a job",
      "Transform data with PySpark and SQL in notebooks",
      "Create and manage Delta tables in Unity Catalog",
      "Ingest new files incrementally with Auto Loader",
      "Design bronze, silver and gold layers for a real project",
      "Handle updates and change data capture (CDC) with MERGE",
      "Build declarative pipelines with built-in data quality rules",
      "Orchestrate multi-task workflows with Lakeflow Jobs"
    ],
    "whatYouWillLearn": [
      "Navigate the workspace and pick the right compute for a job",
      "Transform data with PySpark and SQL in notebooks",
      "Create and manage Delta tables in Unity Catalog",
      "Ingest new files incrementally with Auto Loader",
      "Design bronze, silver and gold layers for a real project",
      "Handle updates and change data capture (CDC) with MERGE",
      "Build declarative pipelines with built-in data quality rules",
      "Orchestrate multi-task workflows with Lakeflow Jobs"
    ],
    "skillsDeveloped": [
      "Lakehouse architecture",
      "Workspace and compute",
      "Medallion architecture",
      "Auto Loader",
      "Lakeflow Declarative Pipelines",
      "Expectations",
      "Unity Catalog security",
      "Fine-grained access",
      "Foundation models and AI Gateway",
      "AI Functions in SQL"
    ],
    "whoShouldJoin": [
      "Working professionals in data, BI or ETL roles moving to the lakehouse.",
      "Job seekers targeting Databricks data engineer and GenAI engineer roles.",
      "Developers and analysts who want to add AI features to data products."
    ],
    "requirements": [
      "Basic SQL and Python, a GitHub account, and a Databricks workspace. Databricks Free Edition covers most labs; some features (such as Lakeflow Connect or Agent Bricks) may need a company or trial workspace."
    ],
    "modules": [
      {
        "id": "mod_course_databricks_genai_1",
        "title": "Module 1: Databricks Platform and Lakehouse Foundations",
        "duration": "6h 30m",
        "description": "Learn the Databricks workspace, Spark and Delta Lake: the base of every real-time project.",
        "lessons": [
          {
            "id": "les_course_databricks_genai_1_1",
            "title": "1.1 Lakehouse architecture",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Why one platform for data engineering, BI and AI; how Databricks is organised.",
            "description": "Why one platform for data engineering, BI and AI; how Databricks is organised.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_1_2",
            "title": "1.2 Workspace and compute",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Notebooks, Git folders, serverless compute, clusters and SQL warehouses.",
            "description": "Notebooks, Git folders, serverless compute, clusters and SQL warehouses.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_1_3",
            "title": "1.3 Spark essentials",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "notes",
            "summary": "DataFrames, transformations vs actions, PySpark and Spark SQL side by side.",
            "description": "DataFrames, transformations vs actions, PySpark and Spark SQL side by side.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_1_4",
            "title": "1.4 Delta Lake",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "ACID tables, MERGE, time travel, schema enforcement and evolution.",
            "description": "ACID tables, MERGE, time travel, schema enforcement and evolution.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_1_5",
            "title": "1.5 Unity Catalog basics",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Catalog.schema.table naming, managed tables and Volumes for files.",
            "description": "Catalog.schema.table naming, managed tables and Volumes for files.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_1_6",
            "title": "1.6 Genie Code",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "The built-in AI coding agent to write, explain and debug code and SQL.",
            "description": "The built-in AI coding agent to write, explain and debug code and SQL.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Workspace setup and first Delta table Goal: Load raw data and save it as a governed table. Sign up for Databricks Free Edition (or use your company workspace).",
            "description": "Hands-On Labs LAB 1.1  Workspace setup and first Delta table Goal: Load raw data and save it as a governed table. Sign up for Databricks Free Edition (or use your company workspace).",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_databricks_genai_2",
        "title": "Module 2: Data Ingestion and Medallion Architecture",
        "duration": "6h 30m",
        "description": "Bring data in from files, databases and streams and refine it through bronze, silver and gold layers.",
        "lessons": [
          {
            "id": "les_course_databricks_genai_2_1",
            "title": "2.1 Medallion architecture",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Bronze (raw), silver (clean, joined) and gold (business-ready) layers.",
            "description": "Bronze (raw), silver (clean, joined) and gold (business-ready) layers.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_2_2",
            "title": "2.2 Auto Loader",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Incremental file ingestion with cloudFiles, checkpoints and schema inference.",
            "description": "Incremental file ingestion with cloudFiles, checkpoints and schema inference.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_2_3",
            "title": "2.3 Lakeflow Connect",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Managed connectors for databases, SaaS apps (e.g. Salesforce) and storage.",
            "description": "Managed connectors for databases, SaaS apps (e.g. Salesforce) and storage.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_2_4",
            "title": "2.4 Structured Streaming",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Streaming reads and writes, triggers, checkpoints and exactly-once processing.",
            "description": "Streaming reads and writes, triggers, checkpoints and exactly-once processing.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_2_5",
            "title": "2.5 CDC and upserts",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "MERGE INTO and Auto CDC for slowly changing dimensions (SCD Type 1 and 2).",
            "description": "MERGE INTO and Auto CDC for slowly changing dimensions (SCD Type 1 and 2).",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_2_6",
            "title": "2.6 Data quality basics",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Deduplication, null handling, rescued data and schema drift.",
            "description": "Deduplication, null handling, rescued data and schema drift.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Bronze ingestion with Auto Loader Goal: Build an incremental raw layer. Drop JSON order files into a Volume folder.",
            "description": "Hands-On Labs LAB 2.1  Bronze ingestion with Auto Loader Goal: Build an incremental raw layer. Drop JSON order files into a Volume folder.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_databricks_genai_3",
        "title": "Module 3: Pipelines, Orchestration and DevOps",
        "duration": "6h 30m",
        "description": "Turn notebooks into production pipelines that run on schedule, recover from failure and deploy through CI/CD.",
        "lessons": [
          {
            "id": "les_course_databricks_genai_3_1",
            "title": "3.1 Lakeflow Declarative Pipelines",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Streaming tables and materialized views defined in SQL or Python (Spark Declarative Pipelines).",
            "description": "Streaming tables and materialized views defined in SQL or Python (Spark Declarative Pipelines).",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_3_2",
            "title": "3.2 Expectations",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Data quality rules that warn, drop or fail on bad records.",
            "description": "Data quality rules that warn, drop or fail on bad records.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_3_3",
            "title": "3.3 Lakeflow Jobs",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Tasks, dependencies, schedules, file-arrival triggers, if/else and for-each, retries and alerts.",
            "description": "Tasks, dependencies, schedules, file-arrival triggers, if/else and for-each, retries and alerts.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_3_4",
            "title": "3.4 Declarative Automation Bundles",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Define jobs and pipelines as code (formerly Asset Bundles); deploy with the CLI.",
            "description": "Define jobs and pipelines as code (formerly Asset Bundles); deploy with the CLI.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_3_5",
            "title": "3.5 Git folders and CI/CD",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Branching, pull requests and automated deployment from GitHub or Azure DevOps.",
            "description": "Branching, pull requests and automated deployment from GitHub or Azure DevOps.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_3_6",
            "title": "3.6 Performance and cost",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Liquid clustering, OPTIMIZE, Photon, serverless and system tables for monitoring.",
            "description": "Liquid clustering, OPTIMIZE, Photon, serverless and system tables for monitoring.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_3_lab",
            "title": "3.7 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  Declarative pipeline with quality rules Goal: Rebuild the Module 2 flow as a managed pipeline. Create an ETL pipeline in the Lakeflow pipeline editor.",
            "description": "Hands-On Labs LAB 3.1  Declarative pipeline with quality rules Goal: Rebuild the Module 2 flow as a managed pipeline. Create an ETL pipeline in the Lakeflow pipeline editor.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_databricks_genai_4",
        "title": "Module 4: Governance, SQL Analytics and BI",
        "duration": "6h 30m",
        "description": "Secure your data with Unity Catalog and serve it to business users through SQL, dashboards and Genie.",
        "lessons": [
          {
            "id": "les_course_databricks_genai_4_1",
            "title": "4.1 Unity Catalog security",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Privileges, groups, ownership and least-privilege design.",
            "description": "Privileges, groups, ownership and least-privilege design.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_4_2",
            "title": "4.2 Fine-grained access",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Row filters, column masks, tags and attribute-based access control (ABAC).",
            "description": "Row filters, column masks, tags and attribute-based access control (ABAC).",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_4_3",
            "title": "4.3 Lineage and auditing",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Table and column lineage, audit logs and data classification.",
            "description": "Table and column lineage, audit logs and data classification.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_4_4",
            "title": "4.4 Delta Sharing",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Share live data with partners or other workspaces without copying it.",
            "description": "Share live data with partners or other workspaces without copying it.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_4_5",
            "title": "4.5 Databricks SQL",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "SQL warehouses, the SQL editor, query performance and metric views.",
            "description": "SQL warehouses, the SQL editor, query performance and metric views.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_4_6",
            "title": "4.6 AI/BI dashboards and Genie",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Build dashboards and let users ask questions in plain English.",
            "description": "Build dashboards and let users ask questions in plain English.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Secure the gold layer Goal: Apply real-world access rules. Create analyst and manager groups; GRANT SELECT on gold tables to analysts.",
            "description": "Hands-On Labs LAB 4.1  Secure the gold layer Goal: Apply real-world access rules. Create analyst and manager groups; GRANT SELECT on gold tables to analysts.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_databricks_genai_5",
        "title": "Module 5: Generative AI on Databricks",
        "duration": "6h 30m",
        "description": "Use your governed data to build AI features, RAG assistants and agents on the same platform.",
        "lessons": [
          {
            "id": "les_course_databricks_genai_5_1",
            "title": "5.1 Foundation models and AI Gateway",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Use hosted models (open and frontier) with governance, rate limits and cost tracking.",
            "description": "Use hosted models (open and frontier) with governance, rate limits and cost tracking.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_5_2",
            "title": "5.2 AI Functions in SQL",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "ai_query, ai_classify, ai_extract and ai_parse_document on whole tables.",
            "description": "ai_query, ai_classify, ai_extract and ai_parse_document on whole tables.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_5_3",
            "title": "5.3 Vector Search and RAG",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Chunk documents, create embeddings and a vector index, retrieve and answer.",
            "description": "Chunk documents, create embeddings and a vector index, retrieve and answer.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_5_4",
            "title": "5.4 Agent Bricks",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Build agents grounded in enterprise data with auto-evaluation and tuning.",
            "description": "Build agents grounded in enterprise data with auto-evaluation and tuning.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_5_5",
            "title": "5.5 MLflow 3",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Tracing, evaluation with AI judges and monitoring agent quality.",
            "description": "Tracing, evaluation with AI judges and monitoring agent quality.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_5_6",
            "title": "5.6 Apps and MCP",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "video",
            "summary": "Serve agents in Databricks Apps; connect tools via Unity Catalog functions and MCP.",
            "description": "Serve agents in Databricks Apps; connect tools via Unity Catalog functions and MCP.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_databricks_genai_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  AI Functions on support tickets Goal: Add AI to a data pipeline using only SQL. Load a table of customer support tickets.",
            "description": "Hands-On Labs LAB 5.1  AI Functions on support tickets Goal: Add AI to a data pipeline using only SQL. Load a table of customer support tickets.",
            "resources": [
              {
                "name": "Data Engineering and Generative AI on Databricks Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Databricks_DataEngineering_GenAI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "Databricks",
      "Delta Lake",
      "Spark",
      "Unity Catalog",
      "GenAI",
      "Medallion"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_genai_practitioner",
    "title": "From Prompts to Agents with Claude and OpenAI",
    "category": "Generative AI & Agentic Systems",
    "format": "blended",
    "level": "Intermediate",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 28,
    "totalLessons": 35,
    "rating": 4.95,
    "reviewsCount": 478,
    "enrolledCount": 1497,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    "badge": "Fast-Track Practitioner",
    "shortDescription": "This course takes you from understanding how generative AI works to building tools, agents and integrations with Claude and OpenAI. It has five modules in sequence. Each module is one focused session covering only the to...",
    "description": "This course takes you from understanding how generative AI works to building tools, agents and integrations with Claude and OpenAI. It has five modules in sequence. Each module is one focused session covering only the topics you will use most at work and in job interviews, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Explain tokens, context windows and how LLMs generate answers",
      "Choose a model for a task by quality, speed and cost",
      "Spot hallucinations and follow responsible-AI rules at work",
      "Structure prompts with role, context, task, format and examples",
      "Use Projects, Artifacts, Skills and Connectors in daily work",
      "Package a repeated task as a custom Skill",
      "Install Claude Code and run the plan, code, review, commit loop",
      "Steer the agent with CLAUDE.md, plan mode and permissions"
    ],
    "whatYouWillLearn": [
      "Explain tokens, context windows and how LLMs generate answers",
      "Choose a model for a task by quality, speed and cost",
      "Spot hallucinations and follow responsible-AI rules at work",
      "Structure prompts with role, context, task, format and examples",
      "Use Projects, Artifacts, Skills and Connectors in daily work",
      "Package a repeated task as a custom Skill",
      "Install Claude Code and run the plan, code, review, commit loop",
      "Steer the agent with CLAUDE.md, plan mode and permissions"
    ],
    "skillsDeveloped": [
      "What is Generative AI",
      "How LLMs work",
      "Anatomy of a great prompt",
      "Core techniques",
      "Agentic coding",
      "Setup and surfaces",
      "APIs 101",
      "Claude Messages API",
      "The OpenAI ecosystem",
      "Responses API"
    ],
    "whoShouldJoin": [
      "Working professionals who want to use AI every day in their current role.",
      "Job seekers targeting AI engineer, AI automation and AI-enabled analyst or PM roles.",
      "Developers moving to agentic coding and AI integration."
    ],
    "requirements": [
      "A Claude account, a ChatGPT account and a GitHub account. Modules 1-2 need no coding; basic Python helps from Module 3."
    ],
    "modules": [
      {
        "id": "mod_course_genai_practitioner_1",
        "title": "Module 1: Generative AI Basics",
        "duration": "6h 30m",
        "description": "Understand how AI models work, where they fail, and how to pick the right one.",
        "lessons": [
          {
            "id": "les_course_genai_practitioner_1_1",
            "title": "1.1 What is Generative AI",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Where GenAI sits within AI, ML and deep learning, and what makes it different.",
            "description": "Where GenAI sits within AI, ML and deep learning, and what makes it different.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_1_2",
            "title": "1.2 How LLMs work",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Tokens, next-token prediction, transformers and how models are trained.",
            "description": "Tokens, next-token prediction, transformers and how models are trained.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_1_3",
            "title": "1.3 Key settings",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "notes",
            "summary": "Context window, temperature, max tokens and reasoning (extended thinking).",
            "description": "Context window, temperature, max tokens and reasoning (extended thinking).",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_1_4",
            "title": "1.4 The 2026 model landscape",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Claude, OpenAI GPT-5.x, Gemini and open-weight models compared.",
            "description": "Claude, OpenAI GPT-5.x, Gemini and open-weight models compared.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_1_5",
            "title": "1.5 Multimodal AI",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Working with text, images, documents, audio and video.",
            "description": "Working with text, images, documents, audio and video.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_1_6",
            "title": "1.6 Limits and responsible AI",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Hallucinations, bias, knowledge cutoffs, privacy and copyright.",
            "description": "Hallucinations, bias, knowledge cutoffs, privacy and copyright.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Model bake-off Goal: Compare models on a real task from your job. Pick a task: summarise a policy, draft an email or explain an error.",
            "description": "Hands-On Labs LAB 1.1  Model bake-off Goal: Compare models on a real task from your job. Pick a task: summarise a policy, draft an email or explain an error.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_genai_practitioner_2",
        "title": "Module 2: Prompting and Skill Building (Claude 101)",
        "duration": "6h 30m",
        "description": "Write prompts that work the first time and turn them into reusable Projects, Artifacts and Skills.",
        "lessons": [
          {
            "id": "les_course_genai_practitioner_2_1",
            "title": "2.1 Anatomy of a great prompt",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Role, context, task, output format, constraints and success criteria.",
            "description": "Role, context, task, output format, constraints and success criteria.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_2_2",
            "title": "2.2 Core techniques",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Few-shot examples, step-by-step reasoning, XML tags and prompt chaining.",
            "description": "Few-shot examples, step-by-step reasoning, XML tags and prompt chaining.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_2_3",
            "title": "2.3 Projects",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "notes",
            "summary": "Workspaces with knowledge files and custom instructions that persist.",
            "description": "Workspaces with knowledge files and custom instructions that persist.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_2_4",
            "title": "2.4 Artifacts",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Docs, slides, sheets, designs and dashboards you can edit and share.",
            "description": "Docs, slides, sheets, designs and dashboards you can edit and share.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_2_5",
            "title": "2.5 Skills",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Reusable instruction folders (SKILL.md) that Claude loads when needed.",
            "description": "Reusable instruction folders (SKILL.md) that Claude loads when needed.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_2_6",
            "title": "2.6 Connectors and memory",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Link Drive, Gmail, Calendar or Slack; set memory and instructions.",
            "description": "Link Drive, Gmail, Calendar or Slack; set memory and instructions.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Prompt makeover Goal: Turn a vague prompt into a reliable one. Run 'Write a report about our sales.' and note what is missing.",
            "description": "Hands-On Labs LAB 2.1  Prompt makeover Goal: Turn a vague prompt into a reliable one. Run 'Write a report about our sales.' and note what is missing.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_genai_practitioner_3",
        "title": "Module 3: Claude Code 101",
        "duration": "6h 30m",
        "description": "Use an AI agent to read, write, test and ship code from your terminal and IDE.",
        "lessons": [
          {
            "id": "les_course_genai_practitioner_3_1",
            "title": "3.1 Agentic coding",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "How an agent reads files, runs commands and edits code in a loop.",
            "description": "How an agent reads files, runs commands and edits code in a loop.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_3_2",
            "title": "3.2 Setup and surfaces",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Install, sign in, and use it in the terminal, VS Code, desktop or web.",
            "description": "Install, sign in, and use it in the terminal, VS Code, desktop or web.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_3_3",
            "title": "3.3 Core workflow",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "notes",
            "summary": "Explore, plan (plan mode), implement, test, review the diff, commit.",
            "description": "Explore, plan (plan mode), implement, test, review the diff, commit.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_3_4",
            "title": "3.4 Context and memory",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "CLAUDE.md, /init, /clear, /compact and /rewind for long sessions.",
            "description": "CLAUDE.md, /init, /clear, /compact and /rewind for long sessions.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_3_5",
            "title": "3.5 Permissions and safety",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Permission modes, allow/deny rules and reviewing every change.",
            "description": "Permission modes, allow/deny rules and reviewing every change.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_3_6",
            "title": "3.6 Customising",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Slash commands, Skills, hooks, subagents and MCP servers.",
            "description": "Slash commands, Skills, hooks, subagents and MCP servers.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_3_lab",
            "title": "3.7 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  Your first app Goal: Go from an empty folder to a working web app. Install Claude Code from code.claude.com and open a new folder.",
            "description": "Hands-On Labs LAB 3.1  Your first app Goal: Go from an empty folder to a working web app. Install Claude Code from code.claude.com and open a new folder.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_genai_practitioner_4",
        "title": "Module 4: MCP and API Calling",
        "duration": "6h 30m",
        "description": "Connect AI to real systems: call the Claude API, use tools and build your own MCP server.",
        "lessons": [
          {
            "id": "les_course_genai_practitioner_4_1",
            "title": "4.1 APIs 101",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "HTTP, JSON, API keys, rate limits, tokens and how pricing works.",
            "description": "HTTP, JSON, API keys, rate limits, tokens and how pricing works.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_4_2",
            "title": "4.2 Claude Messages API",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "System prompts, model IDs, streaming and the Python SDK.",
            "description": "System prompts, model IDs, streaming and the Python SDK.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_4_3",
            "title": "4.3 Tool use",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "notes",
            "summary": "Describe tools with JSON schema; the model asks, your code runs them.",
            "description": "Describe tools with JSON schema; the model asks, your code runs them.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_4_4",
            "title": "4.4 MCP fundamentals",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Hosts, clients and servers; tools, resources and prompts.",
            "description": "Hosts, clients and servers; tools, resources and prompts.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_4_5",
            "title": "4.5 Build an MCP server",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Python SDK, testing with MCP Inspector, connecting to clients.",
            "description": "Python SDK, testing with MCP Inspector, connecting to clients.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_4_6",
            "title": "4.6 Security",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Prompt injection, least-privilege tools, secrets and human approval.",
            "description": "Prompt injection, least-privilege tools, secrets and human approval.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Your first API call Goal: Call Claude from code. Create an API key in the Claude Console; set ANTHROPIC_API_KEY.",
            "description": "Hands-On Labs LAB 4.1  Your first API call Goal: Call Claude from code. Create an API key in the Claude Console; set ANTHROPIC_API_KEY.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_genai_practitioner_5",
        "title": "Module 5: Doing the Same with OpenAI",
        "duration": "6h 30m",
        "description": "Rebuild your workflows on OpenAI and learn when to use which platform.",
        "lessons": [
          {
            "id": "les_course_genai_practitioner_5_1",
            "title": "5.1 The OpenAI ecosystem",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "ChatGPT (Projects, custom GPTs, Canvas, deep research), API and Codex.",
            "description": "ChatGPT (Projects, custom GPTs, Canvas, deep research), API and Codex.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_5_2",
            "title": "5.2 Responses API",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "OpenAI's main API for new apps, with GPT-5.x models and reasoning effort.",
            "description": "OpenAI's main API for new apps, with GPT-5.x models and reasoning effort.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_5_3",
            "title": "5.3 Function calling and tools",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "notes",
            "summary": "Structured outputs, web search, file search and remote MCP servers.",
            "description": "Structured outputs, web search, file search and remote MCP servers.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_5_4",
            "title": "5.4 Agents SDK",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Agents, handoffs, guardrails and tracing in Python or TypeScript.",
            "description": "Agents, handoffs, guardrails and tracing in Python or TypeScript.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_5_5",
            "title": "5.5 Codex",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "OpenAI's coding agent: CLI, IDE, AGENTS.md and approval modes.",
            "description": "OpenAI's coding agent: CLI, IDE, AGENTS.md and approval modes.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_5_6",
            "title": "5.6 Claude vs OpenAI",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "notesUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "video",
            "summary": "Feature-by-feature map and a checklist for choosing a platform.",
            "description": "Feature-by-feature map and a checklist for choosing a platform.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_genai_practitioner_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  Port your API call Goal: Recreate Lab 4.1 on OpenAI. Create an OpenAI API key; set OPENAI_API_KEY.",
            "description": "Hands-On Labs LAB 5.1  Port your API call Goal: Recreate Lab 4.1 on OpenAI. Create an OpenAI API key; set OPENAI_API_KEY.",
            "resources": [
              {
                "name": "From Prompts to Agents with Claude and OpenAI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/GenAI_Practitioner_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "GenAI",
      "Claude",
      "OpenAI",
      "Agents",
      "MCP",
      "Claude Code"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_sap_analytics_cloud",
    "title": "SAP Analytics Cloud: Reporting and Planning",
    "category": "Enterprise ERP & Cloud",
    "format": "blended",
    "level": "Enterprise",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 32,
    "totalLessons": 34,
    "rating": 4.95,
    "reviewsCount": 369,
    "enrolledCount": 1257,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    "badge": "Enterprise Certified",
    "shortDescription": "This course covers both sides of SAP Analytics Cloud (SAC): reporting (Modules 1-3) and planning (Modules 4-5). You will build one sales and finance project from start to finish: connect data, build models, design dashbo...",
    "description": "This course covers both sides of SAP Analytics Cloud (SAC): reporting (Modules 1-3) and planning (Modules 4-5). You will build one sales and finance project from start to finish: connect data, build models, design dashboards, add AI insights, then run a budget and forecast cycle with automated planning logic. Each module is one focused session covering the features most used in real-time projects, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Choose between live and import connections for a project",
      "Prepare and clean data inside SAC",
      "Build analytic and planning-ready models with hierarchies and currencies",
      "Build responsive stories in the Optimized Story Experience",
      "Use charts, tables, filters and calculations effectively",
      "Apply dashboard design best practices for executives",
      "Use Joule and smart features to find insights faster",
      "Add scripted interactivity to stories"
    ],
    "whatYouWillLearn": [
      "Choose between live and import connections for a project",
      "Prepare and clean data inside SAC",
      "Build analytic and planning-ready models with hierarchies and currencies",
      "Build responsive stories in the Optimized Story Experience",
      "Use charts, tables, filters and calculations effectively",
      "Apply dashboard design best practices for executives",
      "Use Joule and smart features to find insights faster",
      "Add scripted interactivity to stories"
    ],
    "skillsDeveloped": [
      "SAC in SAP Business Data Cloud",
      "Live vs import connections",
      "Optimized Story Experience",
      "Charts and tables",
      "Joule in SAC",
      "Smart insights and smart discovery",
      "Planning concepts",
      "Versions",
      "Data actions",
      "Advanced formulas"
    ],
    "whoShouldJoin": [
      "Working professionals in finance, controlling, BI or SAP BW/BO reporting roles.",
      "Job seekers targeting SAC reporting or SAC planning consultant roles.",
      "Developers and analysts on S/4HANA projects who need dashboards and planning on SAP data."
    ],
    "requirements": [
      "An SAP Analytics Cloud trial or company tenant (planning labs need a planning-enabled licence), sample sales data provided by the trainer, and basic Excel and business knowledge. No coding needed."
    ],
    "modules": [
      {
        "id": "mod_course_sap_analytics_cloud_1",
        "title": "Module 1: SAC Foundations, Connections and Data Models",
        "duration": "6h 30m",
        "description": "Connect SAP Analytics Cloud to your data and build the models that every report and plan depends on.",
        "lessons": [
          {
            "id": "les_course_sap_analytics_cloud_1_1",
            "title": "1.1 SAC in SAP Business Data Cloud",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Where SAC fits with Datasphere, S/4HANA and BW; home screen, files and sharing.",
            "description": "Where SAC fits with Datasphere, S/4HANA and BW; home screen, files and sharing.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_1_2",
            "title": "1.2 Live vs import connections",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Live data from S/4HANA, BW, HANA and Datasphere vs imported and scheduled data.",
            "description": "Live data from S/4HANA, BW, HANA and Datasphere vs imported and scheduled data.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_1_3",
            "title": "1.3 Data preparation",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "notes",
            "summary": "Wrangling, joins of multiple sources, transformations and data quality checks.",
            "description": "Wrangling, joins of multiple sources, transformations and data quality checks.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_1_4",
            "title": "1.4 Model types",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Analytic and planning models; measure-based vs account-based design.",
            "description": "Analytic and planning models; measure-based vs account-based design.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_1_5",
            "title": "1.5 Dimensions and hierarchies",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Generic, account, date and version dimensions; level and parent-child hierarchies.",
            "description": "Generic, account, date and version dimensions; level and parent-child hierarchies.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_1_6",
            "title": "1.6 Currencies and security",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Currency conversion, roles, teams and data access control on dimensions.",
            "description": "Currency conversion, roles, teams and data access control on dimensions.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Import data and build a model Goal: Create a clean sales model from files. Upload a sales CSV and a product master file into SAC.",
            "description": "Hands-On Labs LAB 1.1  Import data and build a model Goal: Create a clean sales model from files. Upload a sales CSV and a product master file into SAC.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_analytics_cloud_2",
        "title": "Module 2: Stories and Dashboards",
        "duration": "6h 30m",
        "description": "Design clear, interactive dashboards that business users understand at a glance.",
        "lessons": [
          {
            "id": "les_course_sap_analytics_cloud_2_1",
            "title": "2.1 Optimized Story Experience",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Pages, responsive layouts, themes, templates and reusable composites.",
            "description": "Pages, responsive layouts, themes, templates and reusable composites.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_2_2",
            "title": "2.2 Charts and tables",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Bar, line, combo, waterfall, Sankey, funnel and gauge charts; tables with drill-down.",
            "description": "Bar, line, combo, waterfall, Sankey, funnel and gauge charts; tables with drill-down.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_2_3",
            "title": "2.3 Filters and interaction",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "notes",
            "summary": "Story and page filters, input controls, linked analysis and hyperlinks.",
            "description": "Story and page filters, input controls, linked analysis and hyperlinks.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_2_4",
            "title": "2.4 Calculations",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Calculated and restricted measures, variance, ranking and threshold colours.",
            "description": "Calculated and restricted measures, variance, ranking and threshold colours.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_2_5",
            "title": "2.5 Data analyzer",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Ad-hoc slice-and-dice on models, BW queries and Datasphere models.",
            "description": "Ad-hoc slice-and-dice on models, BW queries and Datasphere models.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_2_6",
            "title": "2.6 Design best practices",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "KPI tiles at the top, consistent colours, fewer charts, clear titles and mobile view.",
            "description": "KPI tiles at the top, consistent colours, fewer charts, clear titles and mobile view.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Sales performance dashboard Goal: Build an executive overview page. Create a story with a responsive page and your company theme.",
            "description": "Hands-On Labs LAB 2.1  Sales performance dashboard Goal: Build an executive overview page. Create a story with a responsive page and your company theme.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_analytics_cloud_3",
        "title": "Module 3: Augmented Analytics, Scripting and Distribution",
        "duration": "6h 30m",
        "description": "Use AI features, scripting and scheduling to make reports smarter and deliver them automatically.",
        "lessons": [
          {
            "id": "les_course_sap_analytics_cloud_3_1",
            "title": "3.1 Joule in SAC",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Ask questions in natural language, generate charts and get explanations.",
            "description": "Ask questions in natural language, generate charts and get explanations.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_3_2",
            "title": "3.2 Smart insights and smart discovery",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Automatic explanations of changes, key influencers and outliers.",
            "description": "Automatic explanations of changes, key influencers and outliers.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_3_3",
            "title": "3.3 Predictive features",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "notes",
            "summary": "Time-series forecasts in charts and predictive scenarios; Compass simulations.",
            "description": "Time-series forecasts in charts and predictive scenarios; Compass simulations.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_3_4",
            "title": "3.4 Scripting basics",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Buttons, dropdowns and script events to switch views, filter and navigate.",
            "description": "Buttons, dropdowns and script events to switch views, filter and navigate.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_3_5",
            "title": "3.5 Scheduling and publishing",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Scheduled PDF/PowerPoint publications, bookmarks and story sharing.",
            "description": "Scheduled PDF/PowerPoint publications, bookmarks and story sharing.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_3_lab",
            "title": "3.6 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Mobile and collaboration Mobile app, comments, discussions and notifications. Hands-On Labs LAB 3.1  Find insights with AI",
            "description": "Mobile and collaboration Mobile app, comments, discussions and notifications. Hands-On Labs LAB 3.1  Find insights with AI",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_analytics_cloud_4",
        "title": "Module 4: Planning Fundamentals",
        "duration": "6h 30m",
        "description": "Build planning models and input forms so teams can enter, adjust and approve budgets and forecasts.",
        "lessons": [
          {
            "id": "les_course_sap_analytics_cloud_4_1",
            "title": "4.1 Planning concepts",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Budget, forecast and rolling forecast; top-down vs bottom-up planning.",
            "description": "Budget, forecast and rolling forecast; top-down vs bottom-up planning.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_4_2",
            "title": "4.2 Versions",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Actual, Plan and Forecast categories; public and private versions; publishing.",
            "description": "Actual, Plan and Forecast categories; public and private versions; publishing.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_4_3",
            "title": "4.3 Data entry",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "notes",
            "summary": "Input forms, spreading, distribution, copy-paste and mass data entry.",
            "description": "Input forms, spreading, distribution, copy-paste and mass data entry.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_4_4",
            "title": "4.4 Value driver trees",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Link drivers (price, volume, headcount) to results and run what-if changes.",
            "description": "Link drivers (price, volume, headcount) to results and run what-if changes.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_4_5",
            "title": "4.5 Data locking and security",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Lock periods or regions; control who can plan which data.",
            "description": "Lock periods or regions; control who can plan which data.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_4_6",
            "title": "4.6 Calendar and workflow",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Planning tasks, deadlines, reviews, approvals and progress tracking.",
            "description": "Planning tasks, deadlines, reviews, approvals and progress tracking.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Budget input form Goal: Let regional managers enter next year's budget. Create a planning model with Account, Region, Product, Date and Version.",
            "description": "Hands-On Labs LAB 4.1  Budget input form Goal: Let regional managers enter next year's budget. Create a planning model with Account, Region, Product, Date and Version.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_analytics_cloud_5",
        "title": "Module 5: Advanced Planning and Integration",
        "duration": "6h 30m",
        "description": "Automate planning logic and connect plans to SAP systems and AI-driven forecasting.",
        "lessons": [
          {
            "id": "les_course_sap_analytics_cloud_5_1",
            "title": "5.1 Data actions",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Copy, allocation, conversion and fact deletion steps; parameters and story filters.",
            "description": "Copy, allocation, conversion and fact deletion steps; parameters and story filters.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_5_2",
            "title": "5.2 Advanced formulas",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Script-style logic for price-volume, driver-based and conditional calculations.",
            "description": "Script-style logic for price-volume, driver-based and conditional calculations.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_5_3",
            "title": "5.3 Multi actions",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "notes",
            "summary": "Chain data actions, predictive steps, version publishing and API steps.",
            "description": "Chain data actions, predictive steps, version publishing and API steps.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_5_4",
            "title": "5.4 Predictive planning",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Time-series forecasts written into a forecast version.",
            "description": "Time-series forecasts written into a forecast version.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_5_5",
            "title": "5.5 Seamless planning",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Plan data stored in SAP Datasphere; live actuals for variance analysis.",
            "description": "Plan data stored in SAP Datasphere; live actuals for variance analysis.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_5_6",
            "title": "5.6 Integration and AI",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "video",
            "summary": "Export plans to S/4HANA; Joule and planning agents in SAP Enterprise Planning.",
            "description": "Export plans to S/4HANA; Joule and planning agents in SAP Enterprise Planning.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_analytics_cloud_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  Driver-based forecast with data actions Goal: Automate a price and volume forecast. Create a data action that copies actuals into the Forecast version.",
            "description": "Hands-On Labs LAB 5.1  Driver-based forecast with data actions Goal: Automate a price and volume forecast. Create a data action that copies actuals into the Forecast version.",
            "resources": [
              {
                "name": "SAP Analytics Cloud: Reporting and Planning Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Analytics_Cloud_Reporting_Planning_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "SAP SAC",
      "Reporting",
      "Planning",
      "Analytics Cloud",
      "Dashboards"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_sap_datasphere",
    "title": "SAP Business Data Cloud and SAP Datasphere",
    "category": "Enterprise ERP & Cloud",
    "format": "blended",
    "level": "Enterprise",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 34,
    "totalLessons": 35,
    "rating": 4.95,
    "reviewsCount": 476,
    "enrolledCount": 1601,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
    "badge": "Enterprise Certified",
    "shortDescription": "This course covers SAP's data and AI platform from the ground up. You will build one sales analytics project across all five modules: connect SAP and non-SAP sources in SAP Datasphere, replicate and model the data, ...",
    "description": "This course covers SAP's data and AI platform from the ground up. You will build one sales analytics project across all five modules: connect SAP and non-SAP sources in SAP Datasphere, replicate and model the data, combine it with SAP Business Data Cloud data products, report on it in SAP Analytics Cloud, and extend it with SAP Databricks and Joule. Each module is one focused session covering the features most used in real-time projects, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Explain the BDC components and how data flows between them",
      "Set up spaces, users, roles and connections in SAP Datasphere",
      "Navigate the Data Builder, Repository and Catalog",
      "Choose between remote access (federation) and replication",
      "Build replication, transformation and data flows",
      "Schedule and monitor loads with task chains",
      "Build graphical and SQL views with the right semantic usage",
      "Create Analytic Models with measures and variables for reporting"
    ],
    "whatYouWillLearn": [
      "Explain the BDC components and how data flows between them",
      "Set up spaces, users, roles and connections in SAP Datasphere",
      "Navigate the Data Builder, Repository and Catalog",
      "Choose between remote access (federation) and replication",
      "Build replication, transformation and data flows",
      "Schedule and monitor loads with task chains",
      "Build graphical and SQL views with the right semantic usage",
      "Create Analytic Models with measures and variables for reporting"
    ],
    "skillsDeveloped": [
      "Business data fabric and BDC",
      "BDC components",
      "Remote tables vs replication",
      "Replication flows",
      "Graphical and SQL views",
      "Semantic usage",
      "Data products",
      "Catalog and governance",
      "SAP Databricks",
      "Joule and Joule Agents"
    ],
    "whoShouldJoin": [
      "Working professionals in SAP BW, BI or ETL roles moving to SAP Business Data Cloud.",
      "Job seekers targeting SAP Datasphere, BDC and SAP analytics consultant roles.",
      "Developers and analysts in S/4HANA projects who need to deliver reporting and AI on SAP data."
    ],
    "requirements": [
      "Basic SQL and SAP data knowledge, plus an SAP Datasphere trial or company tenant. Data products, insight apps and SAP Databricks need a BDC-enabled tenant; your trainer will provide access or demos."
    ],
    "modules": [
      {
        "id": "mod_course_sap_datasphere_1",
        "title": "Module 1: SAP Business Data Cloud and Datasphere Foundations",
        "duration": "6h 30m",
        "description": "Understand how SAP BDC fits together and set up your Datasphere workspace the way real projects do.",
        "lessons": [
          {
            "id": "les_course_sap_datasphere_1_1",
            "title": "1.1 Business data fabric and BDC",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Why SAP BDC: harmonized SAP data, business semantics kept intact, less extraction.",
            "description": "Why SAP BDC: harmonized SAP data, business semantics kept intact, less extraction.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_1_2",
            "title": "1.2 BDC components",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP Datasphere, SAP Analytics Cloud, SAP Databricks, BW, HANA Cloud and data products.",
            "description": "SAP Datasphere, SAP Analytics Cloud, SAP Databricks, BW, HANA Cloud and data products.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_1_3",
            "title": "1.3 Datasphere tenant tour",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "notes",
            "summary": "Home, Data Builder, Data Access Controls, Data Integration Monitor, Catalog.",
            "description": "Home, Data Builder, Data Access Controls, Data Integration Monitor, Catalog.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_1_4",
            "title": "1.4 Spaces",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Isolated work areas with storage, priority, members and sharing between spaces.",
            "description": "Isolated work areas with storage, priority, members and sharing between spaces.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_1_5",
            "title": "1.5 Users and roles",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Scoped roles (modeler, integrator, viewer) and how projects assign them.",
            "description": "Scoped roles (modeler, integrator, viewer) and how projects assign them.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_1_6",
            "title": "1.6 Connections",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "S/4HANA, BW, cloud databases and files; Cloud Connector and Data Provisioning Agent.",
            "description": "S/4HANA, BW, cloud databases and files; Cloud Connector and Data Provisioning Agent.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Set up your project space Goal: Prepare a working area like a real project. Log in to an SAP Datasphere trial or company tenant.",
            "description": "Hands-On Labs LAB 1.1  Set up your project space Goal: Prepare a working area like a real project. Log in to an SAP Datasphere trial or company tenant.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_datasphere_2",
        "title": "Module 2: Data Integration: Replication, Federation and Flows",
        "duration": "6h 30m",
        "description": "Load SAP and non-SAP data in the right way: federate, replicate, transform and schedule.",
        "lessons": [
          {
            "id": "les_course_sap_datasphere_2_1",
            "title": "2.1 Remote tables vs replication",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Federated access, snapshot and real-time replication, and when to use each.",
            "description": "Federated access, snapshot and real-time replication, and when to use each.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_2_2",
            "title": "2.2 Replication flows",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Initial and delta loads from S/4HANA CDS views, BW and databases to Datasphere or object stores.",
            "description": "Initial and delta loads from S/4HANA CDS views, BW and databases to Datasphere or object stores.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_2_3",
            "title": "2.3 Transformation flows",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "notes",
            "summary": "SQL or graphical transformations with delta handling into target tables.",
            "description": "SQL or graphical transformations with delta handling into target tables.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_2_4",
            "title": "2.4 Data flows",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Python script operators, joins, unions and projections for complex logic.",
            "description": "Python script operators, joins, unions and projections for complex logic.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_2_5",
            "title": "2.5 Task chains",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Run flows in sequence, nest chains, schedule them and send email alerts.",
            "description": "Run flows in sequence, nest chains, schedule them and send email alerts.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_2_6",
            "title": "2.6 Monitoring",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Data Integration Monitor: run logs, failed rows, partitions and performance.",
            "description": "Data Integration Monitor: run logs, failed rows, partitions and performance.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Replication flow with delta Goal: Load SAP data incrementally. Create a replication flow with your source connection.",
            "description": "Hands-On Labs LAB 2.1  Replication flow with delta Goal: Load SAP data incrementally. Create a replication flow with your source connection.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_datasphere_3",
        "title": "Module 3: Data Modeling and Analytic Models",
        "duration": "6h 30m",
        "description": "Turn raw tables into business-ready models with semantics, security and reusable measures.",
        "lessons": [
          {
            "id": "les_course_sap_datasphere_3_1",
            "title": "3.1 Graphical and SQL views",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Joins, unions, calculated columns and SQLScript views.",
            "description": "Joins, unions, calculated columns and SQLScript views.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_3_2",
            "title": "3.2 Semantic usage",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Fact, dimension, text and hierarchy objects; associations between them.",
            "description": "Fact, dimension, text and hierarchy objects; associations between them.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_3_3",
            "title": "3.3 Analytic Model",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "notes",
            "summary": "Measures, calculated and restricted measures, variables and stacked models.",
            "description": "Measures, calculated and restricted measures, variables and stacked models.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_3_4",
            "title": "3.4 Hierarchies and currencies",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Parent-child and level hierarchies; currency and unit conversion.",
            "description": "Parent-child and level hierarchies; currency and unit conversion.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_3_5",
            "title": "3.5 Data Access Controls",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Row-level security based on users, criteria or existing authorisations.",
            "description": "Row-level security based on users, criteria or existing authorisations.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_3_6",
            "title": "3.6 Performance",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "View persistence, partitioning and runtime metrics to speed up queries.",
            "description": "View persistence, partitioning and runtime metrics to speed up queries.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_3_lab",
            "title": "3.7 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  Build a star schema Goal: Model sales data the way reports need it. Create dimension views for Customer, Product and Time with text associations.",
            "description": "Hands-On Labs LAB 3.1  Build a star schema Goal: Model sales data the way reports need it. Create dimension views for Customer, Product and Time with text associations.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_datasphere_4",
        "title": "Module 4: BDC Data Products, Analytics and BW Modernization",
        "duration": "6h 30m",
        "description": "Use SAP-managed data products, share data with zero copy, and deliver analytics in SAP Analytics Cloud.",
        "lessons": [
          {
            "id": "les_course_sap_datasphere_4_1",
            "title": "4.1 Data products",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP-managed, curated datasets on a harmonized model; customer-created data products.",
            "description": "SAP-managed, curated datasets on a harmonized model; customer-created data products.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_4_2",
            "title": "4.2 Catalog and governance",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Discover data products, glossary terms, KPIs, lineage and impact analysis.",
            "description": "Discover data products, glossary terms, KPIs, lineage and impact analysis.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_4_3",
            "title": "4.3 Insight apps",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "notes",
            "summary": "Prebuilt analytics and planning apps (e.g. working capital, people analytics) on data products.",
            "description": "Prebuilt analytics and planning apps (e.g. working capital, people analytics) on data products.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_4_4",
            "title": "4.4 Zero-copy sharing",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Delta Sharing between BDC, SAP Databricks and third-party platforms (BDC Connect).",
            "description": "Delta Sharing between BDC, SAP Databricks and third-party platforms (BDC Connect).",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_4_5",
            "title": "4.5 SAP Analytics Cloud",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Stories, live connections to Analytic Models, and planning basics.",
            "description": "Stories, live connections to Analytic Models, and planning basics.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_4_6",
            "title": "4.6 BW modernization",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "BW private cloud edition, BW bridge and turning BW data into data products.",
            "description": "BW private cloud edition, BW bridge and turning BW data into data products.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Work with data products Goal: Use curated SAP data instead of building extracts. Open the BDC cockpit or Catalog and browse data products by business area.",
            "description": "Hands-On Labs LAB 4.1  Work with data products Goal: Use curated SAP data instead of building extracts. Open the BDC cockpit or Catalog and browse data products by business area.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_datasphere_5",
        "title": "Module 5: AI with SAP Business Data Cloud",
        "duration": "6h 30m",
        "description": "Use governed SAP data for machine learning, AI agents and natural-language analytics.",
        "lessons": [
          {
            "id": "les_course_sap_datasphere_5_1",
            "title": "5.1 SAP Databricks",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Notebooks, ML and data engineering on SAP data products, with results shared back.",
            "description": "Notebooks, ML and data engineering on SAP data products, with results shared back.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_5_2",
            "title": "5.2 Joule and Joule Agents",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP's AI assistant and agents that act across SAP business processes.",
            "description": "SAP's AI assistant and agents that act across SAP business processes.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_5_3",
            "title": "5.3 SAP Knowledge Graph",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "notes",
            "summary": "Business context that links data and processes so AI answers are grounded.",
            "description": "Business context that links data and processes so AI answers are grounded.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_5_4",
            "title": "5.4 HANA Cloud for AI",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Vector engine, graph and multi-model processing as the AI database for BDC.",
            "description": "Vector engine, graph and multi-model processing as the AI database for BDC.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_5_5",
            "title": "5.5 SAP AI Core and generative AI hub",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Access to leading LLMs with SAP governance, orchestration and grounding.",
            "description": "Access to leading LLMs with SAP governance, orchestration and grounding.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_5_6",
            "title": "5.6 Joule Studio",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "video",
            "summary": "Build custom agents and skills on top of SAP data and APIs.",
            "description": "Build custom agents and skills on top of SAP data and APIs.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_datasphere_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  Forecast with SAP Databricks Goal: Add machine learning to a data product. Open SAP Databricks from the BDC cockpit and access a shared sales data product.",
            "description": "Hands-On Labs LAB 5.1  Forecast with SAP Databricks Goal: Add machine learning to a data product. Open SAP Databricks from the BDC cockpit and access a shared sales data product.",
            "resources": [
              {
                "name": "SAP Business Data Cloud and SAP Datasphere Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_BDC_Datasphere_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "SAP Datasphere",
      "BDC",
      "Data Fabric",
      "Data Modeling",
      "SAP AI"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_sap_joule_business_ai",
    "title": "SAP Joule Studio and SAP Business AI",
    "category": "Enterprise ERP & Cloud",
    "format": "blended",
    "level": "Enterprise",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 30,
    "totalLessons": 35,
    "rating": 4.95,
    "reviewsCount": 346,
    "enrolledCount": 1675,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    "badge": "Next-Gen SAP AI",
    "shortDescription": "This course covers SAP Business AI from strategy to hands-on building. You will use Joule and SAP-delivered AI, then build your own skills and agents in Joule Studio, connect them to SAP and non-SAP systems with MCP, A2A...",
    "description": "This course covers SAP Business AI from strategy to hands-on building. You will use Joule and SAP-delivered AI, then build your own skills and agents in Joule Studio, connect them to SAP and non-SAP systems with MCP, A2A and workflows, and build custom AI apps with the generative AI hub on SAP BTP. One procure-to-pay scenario runs through all five modules. Each module is one focused session covering the features most used in real-time projects, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Explain the SAP Business AI portfolio and platform layers",
      "Tell the difference between embedded AI, Joule skills and Joule agents",
      "Apply SAP's responsible-AI and licensing rules to project decisions",
      "Write effective prompts for Joule in business contexts",
      "Use SAP-delivered Joule Agents and embedded AI features",
      "Use Joule for Consultants and Joule for Developers",
      "Create Joule skills that call SAP and non-SAP APIs",
      "Build custom Joule agents with instructions, tools and grounding documents"
    ],
    "whatYouWillLearn": [
      "Explain the SAP Business AI portfolio and platform layers",
      "Tell the difference between embedded AI, Joule skills and Joule agents",
      "Apply SAP's responsible-AI and licensing rules to project decisions",
      "Write effective prompts for Joule in business contexts",
      "Use SAP-delivered Joule Agents and embedded AI features",
      "Use Joule for Consultants and Joule for Developers",
      "Create Joule skills that call SAP and non-SAP APIs",
      "Build custom Joule agents with instructions, tools and grounding documents"
    ],
    "skillsDeveloped": [
      "SAP Business AI portfolio",
      "SAP Business AI Platform",
      "Joule capabilities",
      "Prompting for business",
      "Joule Studio overview",
      "Joule skills",
      "APIs and destinations",
      "MCP tools",
      "SAP AI Core and AI Launchpad",
      "Generative AI hub model library"
    ],
    "whoShouldJoin": [
      "Working professionals in SAP functional, technical or BTP roles adding AI skills.",
      "Job seekers targeting SAP AI consultant, Joule Studio developer or BTP developer roles.",
      "Developers and analysts who want to build AI agents and apps on SAP data and processes."
    ],
    "requirements": [
      "An SAP Universal ID, access to Joule Studio (SAP learning environment, BTP trial or company tenant) and SAP AI Core for Module 5. Modules 1-4 are low-code; basic Python helps in Module 5."
    ],
    "modules": [
      {
        "id": "mod_course_sap_joule_business_ai_1",
        "title": "Module 1: SAP Business AI Foundations",
        "duration": "6h 30m",
        "description": "Understand SAP's AI strategy and how Joule, agents, data and governance fit together.",
        "lessons": [
          {
            "id": "les_course_sap_joule_business_ai_1_1",
            "title": "1.1 SAP Business AI portfolio",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Embedded AI in SAP apps, Joule, Joule Agents and custom AI on SAP BTP.",
            "description": "Embedded AI in SAP apps, Joule, Joule Agents and custom AI on SAP BTP.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_1_2",
            "title": "1.2 SAP Business AI Platform",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Context layer (Business Data Cloud, Knowledge Graph), build layer (Joule Studio), governance layer.",
            "description": "Context layer (Business Data Cloud, Knowledge Graph), build layer (Joule Studio), governance layer.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_1_3",
            "title": "1.3 Joule and Joule Work",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "SAP's AI assistant, Joule Assistants by function, and the Joule Work workspace.",
            "description": "SAP's AI assistant, Joule Assistants by function, and the Joule Work workspace.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_1_4",
            "title": "1.4 Skills vs agents",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Skills run rule-based tasks; agents plan and reason toward a goal using tools.",
            "description": "Skills run rule-based tasks; agents plan and reason toward a goal using tools.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_1_5",
            "title": "1.5 Grounding and context",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Why business data, processes and the Knowledge Graph make AI answers reliable.",
            "description": "Why business data, processes and the Knowledge Graph make AI answers reliable.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_1_6",
            "title": "1.6 Responsible AI and licensing",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP AI ethics, data privacy, base vs premium AI features and AI units.",
            "description": "SAP AI ethics, data privacy, base vs premium AI features and AI units.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Tour Joule in an SAP application Goal: See what SAP-delivered AI already does. Open Joule in an SAP cloud app (S/4HANA Cloud, SuccessFactors or SAP Build).",
            "description": "Hands-On Labs LAB 1.1  Tour Joule in an SAP application Goal: See what SAP-delivered AI already does. Open Joule in an SAP cloud app (S/4HANA Cloud, SuccessFactors or SAP Build).",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_joule_business_ai_2",
        "title": "Module 2: Joule and Embedded AI in SAP Applications",
        "duration": "6h 30m",
        "description": "Use Joule and SAP-delivered AI features productively and safely in daily SAP work.",
        "lessons": [
          {
            "id": "les_course_sap_joule_business_ai_2_1",
            "title": "2.1 Joule capabilities",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Navigation, information lookup, transactions and summarisation across SAP apps.",
            "description": "Navigation, information lookup, transactions and summarisation across SAP apps.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_2_2",
            "title": "2.2 Prompting for business",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Clear goals, business context, constraints and checking results against the system.",
            "description": "Clear goals, business context, constraints and checking results against the system.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_2_3",
            "title": "2.3 SAP-delivered Joule Agents",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Ready agents for areas such as finance, procurement, service and HR.",
            "description": "Ready agents for areas such as finance, procurement, service and HR.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_2_4",
            "title": "2.4 Embedded AI features",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Document extraction, intelligent recommendations, anomaly detection and text generation.",
            "description": "Document extraction, intelligent recommendations, anomaly detection and text generation.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_2_5",
            "title": "2.5 Joule for Consultants and Developers",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Expert configuration guidance; ABAP and CAP code generation and explanation.",
            "description": "Expert configuration guidance; ABAP and CAP code generation and explanation.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_2_6",
            "title": "2.6 Trust and control",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Human review, audit trails, data access rights and when not to rely on AI.",
            "description": "Human review, audit trails, data access rights and when not to rely on AI.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Business prompts with Joule Goal: Get reliable results from Joule. Ask Joule a vague question and note the answer quality.",
            "description": "Hands-On Labs LAB 2.1  Business prompts with Joule Goal: Get reliable results from Joule. Ask Joule a vague question and note the answer quality.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_joule_business_ai_3",
        "title": "Module 3: Joule Studio: Building Skills and Agents",
        "duration": "6h 30m",
        "description": "Build, test and deploy your own Joule skills and AI agents grounded in business data.",
        "lessons": [
          {
            "id": "les_course_sap_joule_business_ai_3_1",
            "title": "3.1 Joule Studio overview",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP's environment for building skills, agents, apps and workflows; projects and environments.",
            "description": "SAP's environment for building skills, agents, apps and workflows; projects and environments.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_3_2",
            "title": "3.2 Joule skills",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Triggers, parameters, actions, API calls through destinations, and response formatting.",
            "description": "Triggers, parameters, actions, API calls through destinations, and response formatting.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_3_3",
            "title": "3.3 Custom agents",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Goal, expertise, instructions, tools, model choice and AI-assisted agent design.",
            "description": "Goal, expertise, instructions, tools, model choice and AI-assisted agent design.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_3_4",
            "title": "3.4 Grounding",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Add documents, data products and Knowledge Graph context so agents answer correctly.",
            "description": "Add documents, data products and Knowledge Graph context so agents answer correctly.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_3_5",
            "title": "3.5 Extending Joule Agents",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Add your own tools or steps to SAP-delivered agents without changing the core.",
            "description": "Add your own tools or steps to SAP-delivered agents without changing the core.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_3_6",
            "title": "3.6 Test, deploy, monitor",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Test chat, versioning, deployment to Joule and execution monitoring.",
            "description": "Test chat, versioning, deployment to Joule and execution monitoring.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_3_lab",
            "title": "3.7 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  Build a Joule skill Goal: Answer 'What is the status of order X?' in Joule. Create a Joule Studio project and a new skill with a sales order number parameter.",
            "description": "Hands-On Labs LAB 3.1  Build a Joule skill Goal: Answer 'What is the status of order X?' in Joule. Create a Joule Studio project and a new skill with a sales order number parameter.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_joule_business_ai_4",
        "title": "Module 4: Connecting Agents: MCP, A2A, APIs and Workflows",
        "duration": "6h 30m",
        "description": "Connect agents to SAP and non-SAP systems, other agents and approval workflows.",
        "lessons": [
          {
            "id": "les_course_sap_joule_business_ai_4_1",
            "title": "4.1 APIs and destinations",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP Business Accelerator Hub, OData and REST APIs, BTP destinations and authentication.",
            "description": "SAP Business Accelerator Hub, OData and REST APIs, BTP destinations and authentication.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_4_2",
            "title": "4.2 MCP tools",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Model Context Protocol: expose APIs and Integration Suite flows as tools agents can call.",
            "description": "Model Context Protocol: expose APIs and Integration Suite flows as tools agents can call.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_4_3",
            "title": "4.3 Agent2Agent (A2A)",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Joule Agents calling third-party agents and vice versa, with governance.",
            "description": "Joule Agents calling third-party agents and vice versa, with governance.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_4_4",
            "title": "4.4 Workflows and approvals",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "SAP Build Process Automation: forms, decisions and human-in-the-loop steps.",
            "description": "SAP Build Process Automation: forms, decisions and human-in-the-loop steps.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_4_5",
            "title": "4.5 System-triggered agents",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Start agents from business events instead of a chat message.",
            "description": "Start agents from business events instead of a chat message.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_4_6",
            "title": "4.6 Business context",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Data products from Business Data Cloud and Knowledge Graph as agent context.",
            "description": "Data products from Business Data Cloud and Knowledge Graph as agent context.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Add an MCP tool to your agent Goal: Give the agent access to a new system. Pick an API (e.g. a supplier master or a public exchange-rate API).",
            "description": "Hands-On Labs LAB 4.1  Add an MCP tool to your agent Goal: Give the agent access to a new system. Pick an API (e.g. a supplier master or a public exchange-rate API).",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_joule_business_ai_5",
        "title": "Module 5: Pro-Code AI on SAP BTP: Generative AI Hub and AI Core",
        "duration": "6h 30m",
        "description": "Build custom AI apps with SAP's model library, orchestration and governance for advanced use cases.",
        "lessons": [
          {
            "id": "les_course_sap_joule_business_ai_5_1",
            "title": "5.1 SAP AI Core and AI Launchpad",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Resource groups, deployments, model access and usage monitoring.",
            "description": "Resource groups, deployments, model access and usage monitoring.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_5_2",
            "title": "5.2 Generative AI hub model library",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Frontier models (Anthropic, OpenAI, Google, Mistral) and SAP models such as SAP-RPT.",
            "description": "Frontier models (Anthropic, OpenAI, Google, Mistral) and SAP models such as SAP-RPT.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_5_3",
            "title": "5.3 Orchestration service",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Templating, grounding, data masking, content filtering and translation in one pipeline.",
            "description": "Templating, grounding, data masking, content filtering and translation in one pipeline.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_5_4",
            "title": "5.4 Prompt registry and optimization",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Version prompts, test across models and optimise automatically.",
            "description": "Version prompts, test across models and optimise automatically.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_5_5",
            "title": "5.5 SDKs and RAG",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "SAP Cloud SDK for AI (Python/JavaScript); HANA Cloud vector engine for RAG.",
            "description": "SAP Cloud SDK for AI (Python/JavaScript); HANA Cloud vector engine for RAG.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_5_6",
            "title": "5.6 Governance",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "AI Agent Hub, cost control, security reviews and choosing low-code vs pro-code.",
            "description": "AI Agent Hub, cost control, security reviews and choosing low-code vs pro-code.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_joule_business_ai_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  Orchestration pipeline Goal: Call an LLM safely with enterprise controls. In SAP AI Launchpad, open the generative AI hub and test two models in the playground.",
            "description": "Hands-On Labs LAB 5.1  Orchestration pipeline Goal: Call an LLM safely with enterprise controls. In SAP AI Launchpad, open the generative AI hub and test two models in the playground.",
            "resources": [
              {
                "name": "SAP Joule Studio and SAP Business AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_Joule_Studio_Business_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "SAP Joule",
      "Joule Studio",
      "Business AI",
      "SAP BTP",
      "AI Core",
      "Agents"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_sap_s4hana",
    "title": "S/4HANA Embedded Analytics with CDS Views",
    "category": "Enterprise ERP & Cloud",
    "format": "blended",
    "level": "Enterprise",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 32,
    "totalLessons": 35,
    "rating": 4.95,
    "reviewsCount": 378,
    "enrolledCount": 1266,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    "badge": "S/4HANA Certified",
    "shortDescription": "This course teaches real-time reporting inside SAP S/4HANA using ABAP Core Data Services (CDS). You will build one sales analytics project from start to finish: explore SAP's standard data model, write CDS views, mo...",
    "description": "This course teaches real-time reporting inside SAP S/4HANA using ABAP Core Data Services (CDS). You will build one sales analytics project from start to finish: explore SAP's standard data model, write CDS views, model a star schema with analytical queries, publish reports and KPIs in Fiori, and connect the model to SAP Analytics Cloud and Datasphere. Each module is one focused session covering the features most used in real-time projects, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Explain the embedded analytics architecture and when to use it",
      "Navigate the Virtual Data Model (VDM) and its view layers",
      "Find, test and reuse SAP-delivered CDS views and queries",
      "Create CDS view entities in ABAP Development Tools (ADT)",
      "Use associations, calculations, parameters and annotations correctly",
      "Secure views with access controls (DCL)",
      "Create dimension, text and hierarchy views",
      "Build cube views with measures and foreign-key associations"
    ],
    "whatYouWillLearn": [
      "Explain the embedded analytics architecture and when to use it",
      "Navigate the Virtual Data Model (VDM) and its view layers",
      "Find, test and reuse SAP-delivered CDS views and queries",
      "Create CDS view entities in ABAP Development Tools (ADT)",
      "Use associations, calculations, parameters and annotations correctly",
      "Secure views with access controls (DCL)",
      "Create dimension, text and hierarchy views",
      "Build cube views with measures and foreign-key associations"
    ],
    "skillsDeveloped": [
      "Embedded analytics architecture",
      "When to use what",
      "ADT setup",
      "CDS view entities",
      "Dimension and text views",
      "Hierarchies",
      "Custom CDS Views app",
      "Custom Analytical Queries app",
      "OData with RAP",
      "SAP Analytics Cloud"
    ],
    "whoShouldJoin": [
      "Working professionals in SAP functional, BW or reporting roles moving to S/4HANA.",
      "Job seekers targeting S/4HANA analytics, CDS or ABAP developer roles.",
      "Developers and analysts on S/4HANA projects who need operational reports on live data."
    ],
    "requirements": [
      "Access to an S/4HANA system with developer and key user roles (company sandbox or trainer-provided system), Eclipse with ABAP Development Tools, and basic SQL. Modules 1 and 4 need no coding."
    ],
    "modules": [
      {
        "id": "mod_course_sap_s4hana_1",
        "title": "Module 1: Embedded Analytics Foundations and the Virtual Data Model",
        "duration": "6h 30m",
        "description": "Understand how S/4HANA reports on live transactional data and find the right standard CDS views.",
        "lessons": [
          {
            "id": "les_course_sap_s4hana_1_1",
            "title": "1.1 Embedded analytics architecture",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Real-time reporting in the same system: CDS views, analytic engine, Fiori apps.",
            "description": "Real-time reporting in the same system: CDS views, analytic engine, Fiori apps.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_1_2",
            "title": "1.2 When to use what",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Embedded analytics vs BW, Datasphere and SAP Analytics Cloud.",
            "description": "Embedded analytics vs BW, Datasphere and SAP Analytics Cloud.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_1_3",
            "title": "1.3 Virtual Data Model (VDM)",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "notes",
            "summary": "Basic (I_), composite and consumption (C_) views, cubes and queries.",
            "description": "Basic (I_), composite and consumption (C_) views, cubes and queries.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_1_4",
            "title": "1.4 Released views and APIs",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Release contracts, stable views for extensions, SAP Business Accelerator Hub.",
            "description": "Release contracts, stable views for extensions, SAP Business Accelerator Hub.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_1_5",
            "title": "1.5 Finding views",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "View Browser, Query Browser and ADT search by data category and annotations.",
            "description": "View Browser, Query Browser and ADT search by data category and annotations.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_1_6",
            "title": "1.6 Tools by role",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Key user apps (no code) vs developer tools (ADT in Eclipse); cloud vs on-premise.",
            "description": "Key user apps (no code) vs developer tools (ADT in Eclipse); cloud vs on-premise.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Explore the VDM Goal: Find the standard views behind a business process. Open the View Browser app and search for sales order views.",
            "description": "Hands-On Labs LAB 1.1  Explore the VDM Goal: Find the standard views behind a business process. Open the View Browser app and search for sales order views.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_s4hana_2",
        "title": "Module 2: ABAP CDS Fundamentals",
        "duration": "6h 30m",
        "description": "Write CDS view entities with joins, associations, calculations, parameters and security.",
        "lessons": [
          {
            "id": "les_course_sap_s4hana_2_1",
            "title": "2.1 ADT setup",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Eclipse with ABAP Development Tools, packages, transport requests and activation.",
            "description": "Eclipse with ABAP Development Tools, packages, transport requests and activation.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_2_2",
            "title": "2.2 CDS view entities",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "define view entity syntax, key fields, joins, unions and aliases.",
            "description": "define view entity syntax, key fields, joins, unions and aliases.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_2_3",
            "title": "2.3 Associations",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "notes",
            "summary": "Cardinality, path expressions and exposing associations for consumers.",
            "description": "Cardinality, path expressions and exposing associations for consumers.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_2_4",
            "title": "2.4 Expressions and functions",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "CASE, CAST, arithmetic, string, date and currency/unit conversion functions.",
            "description": "CASE, CAST, arithmetic, string, date and currency/unit conversion functions.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_2_5",
            "title": "2.5 Parameters and annotations",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Input parameters, @EndUserText, @Semantics for amounts, currencies and units.",
            "description": "Input parameters, @EndUserText, @Semantics for amounts, currencies and units.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_2_6",
            "title": "2.6 Access control (DCL)",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Role definitions with PFCG conditions so users see only permitted data.",
            "description": "Role definitions with PFCG conditions so users see only permitted data.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Your first CDS view entity Goal: Build a clean sales item view. In ADT, create package Z_ANALYTICS and a CDS data definition.",
            "description": "Hands-On Labs LAB 2.1  Your first CDS view entity Goal: Build a clean sales item view. In ADT, create package Z_ANALYTICS and a CDS data definition.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_s4hana_3",
        "title": "Module 3: Analytical Modeling: Dimensions, Cubes and Queries",
        "duration": "6h 30m",
        "description": "Build the star schema and analytical queries that power reports in Fiori, Excel and SAC.",
        "lessons": [
          {
            "id": "les_course_sap_s4hana_3_1",
            "title": "3.1 Dimension and text views",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "@Analytics.dataCategory #DIMENSION, representative key, #TEXT with language.",
            "description": "@Analytics.dataCategory #DIMENSION, representative key, #TEXT with language.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_3_2",
            "title": "3.2 Hierarchies",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Parent-child hierarchy views and how queries display them.",
            "description": "Parent-child hierarchy views and how queries display them.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_3_3",
            "title": "3.3 Cube views",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "notes",
            "summary": "#CUBE data category, aggregation defaults and foreign-key associations to dimensions.",
            "description": "#CUBE data category, aggregation defaults and foreign-key associations to dimensions.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_3_4",
            "title": "3.4 Analytical queries (current syntax)",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "define transient view entity ... provider contract analytical_query as projection on a cube.",
            "description": "define transient view entity ... provider contract analytical_query as projection on a cube.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_3_5",
            "title": "3.5 Query features",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Rows and columns, restricted and calculated measures, filters, variables, totals.",
            "description": "Rows and columns, restricted and calculated measures, filters, variables, totals.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_3_6",
            "title": "3.6 Migration and testing",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Replacing older @Analytics.query views; preview in ADT and the Query Browser.",
            "description": "Replacing older @Analytics.query views; preview in ADT and the Query Browser.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_3_lab",
            "title": "3.7 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  Build a sales star schema Goal: Model dimensions and a cube. Create Customer and Product dimension views with text views.",
            "description": "Hands-On Labs LAB 3.1  Build a sales star schema Goal: Model dimensions and a cube. Create Customer and Product dimension views with text views.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_s4hana_4",
        "title": "Module 4: Key User Tools and Fiori Analytical Apps",
        "duration": "6h 30m",
        "description": "Build reports and KPIs without code, and present them in the Fiori apps business users open every day.",
        "lessons": [
          {
            "id": "les_course_sap_s4hana_4_1",
            "title": "4.1 Custom CDS Views app",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Build views on released data sources with joins, fields and parameters, no code.",
            "description": "Build views on released data sources with joins, fields and parameters, no code.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_4_2",
            "title": "4.2 Custom Analytical Queries app",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Design queries with rows, columns, filters, restricted and calculated measures.",
            "description": "Design queries with rows, columns, filters, restricted and calculated measures.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_4_3",
            "title": "4.3 KPI Design (Smart Business)",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "notes",
            "summary": "Define KPIs, evaluations, thresholds and drill-down tiles.",
            "description": "Define KPIs, evaluations, thresholds and drill-down tiles.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_4_4",
            "title": "4.4 Fiori analytical app types",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Multidimensional reports, Analytical List Page, Overview Page and charts.",
            "description": "Multidimensional reports, Analytical List Page, Overview Page and charts.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_4_5",
            "title": "4.5 Launchpad integration",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Publish reports as tiles, assign to catalogs, spaces and roles.",
            "description": "Publish reports as tiles, assign to catalogs, spaces and roles.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_4_6",
            "title": "4.6 Analysis for Office",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Excel-based analysis on analytical queries for finance power users.",
            "description": "Excel-based analysis on analytical queries for finance power users.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  No-code report Goal: Create a report as a key user. In Custom CDS Views, create a cube-type view on released sales sources.",
            "description": "Hands-On Labs LAB 4.1  No-code report Goal: Create a report as a key user. In Custom CDS Views, create a cube-type view on released sales sources.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_sap_s4hana_5",
        "title": "Module 5: Integration, Performance and Beyond Embedded",
        "duration": "6h 30m",
        "description": "Expose CDS models to other tools, keep them fast and secure, and connect S/4HANA to the wider SAP data platform.",
        "lessons": [
          {
            "id": "les_course_sap_s4hana_5_1",
            "title": "5.1 OData with RAP",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Service definition and service binding; Fiori elements apps from UI annotations.",
            "description": "Service definition and service binding; Fiori elements apps from UI annotations.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_5_2",
            "title": "5.2 SAP Analytics Cloud",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Live connection to S/4HANA analytical queries for dashboards and planning.",
            "description": "Live connection to S/4HANA analytical queries for dashboards and planning.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_5_3",
            "title": "5.3 Data extraction",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "notes",
            "summary": "@Analytics.dataExtraction for delta extraction to SAP Datasphere and BW.",
            "description": "@Analytics.dataExtraction for delta extraction to SAP Datasphere and BW.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_5_4",
            "title": "5.4 SAP Business Data Cloud",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "How S/4HANA data reaches BDC as SAP-managed data products.",
            "description": "How S/4HANA data reaches BDC as SAP-managed data products.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_5_5",
            "title": "5.5 Performance",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Filter early, avoid complex joins in queries, use parameters, check SQL plans.",
            "description": "Filter early, avoid complex joins in queries, use parameters, check SQL plans.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_5_6",
            "title": "5.6 Lifecycle and governance",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "notesUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "video",
            "summary": "Naming (Z namespaces), transports, extensibility rules and clean core.",
            "description": "Naming (Z namespaces), transports, extensibility rules and clean core.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_sap_s4hana_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  From CDS to Fiori app Goal: Publish your model as a business app. Add @UI annotations (line items, selection fields) to a consumption view.",
            "description": "Hands-On Labs LAB 5.1  From CDS to Fiori app Goal: Publish your model as a business app. Add @UI annotations (line items, selection fields) to a consumption view.",
            "resources": [
              {
                "name": "S/4HANA Embedded Analytics with CDS Views Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/SAP_S4HANA_Embedded_Analytics_CDS_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "SAP S/4HANA",
      "CDS Views",
      "VDM",
      "Embedded Analytics",
      "Fiori Apps"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  },
  {
    "id": "course_snowflake_modelling_ai",
    "title": "Snowflake Data Modelling and AI",
    "category": "Data Engineering & AI",
    "format": "blended",
    "level": "Advanced",
    "instructorName": "Zoel",
    "instructorTitle": "Principal AI & Cloud Architect, AmIzent Tech Services",
    "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    "durationHours": 32,
    "totalLessons": 36,
    "rating": 4.95,
    "reviewsCount": 474,
    "enrolledCount": 1697,
    "priceUSD": 499,
    "isFree": false,
    "thumbnail": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    "bannerImage": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    "badge": "Snowflake Certified",
    "shortDescription": "This course takes you from Snowflake foundations and data modelling (Modules 1-2) to Snowflake AI (Modules 3-5): AI functions in SQL, document search, natural-language analytics, agents and machine learning. One sales an...",
    "description": "This course takes you from Snowflake foundations and data modelling (Modules 1-2) to Snowflake AI (Modules 3-5): AI functions in SQL, document search, natural-language analytics, agents and machine learning. One sales and customer-service project runs through all five modules, from raw files to a governed model and an AI agent business users can talk to. Each module is one focused session covering the features most used in real-time projects, with hands-on labs you complete step by step.",
    "learningOutcomes": [
      "Explain Snowflake's architecture and how compute and storage are billed",
      "Load batch, file and streaming data into Snowflake",
      "Use time travel, zero-copy cloning and role-based access",
      "Design star schema and Data Vault models in Snowflake",
      "Build automated pipelines with dynamic tables, streams and tasks",
      "Create semantic views that BI tools and AI agents share",
      "Use Cortex AI functions on text, documents and media with SQL",
      "Design semantic views as the shared business context for AI agents"
    ],
    "whatYouWillLearn": [
      "Explain Snowflake's architecture and how compute and storage are billed",
      "Load batch, file and streaming data into Snowflake",
      "Use time travel, zero-copy cloning and role-based access",
      "Design star schema and Data Vault models in Snowflake",
      "Build automated pipelines with dynamic tables, streams and tasks",
      "Create semantic views that BI tools and AI agents share",
      "Use Cortex AI functions on text, documents and media with SQL",
      "Design semantic views as the shared business context for AI agents"
    ],
    "skillsDeveloped": [
      "Architecture",
      "Objects and roles",
      "Layered architecture",
      "Dimensional modelling",
      "Cortex AI functions",
      "Documents and multimodal",
      "RAG basics",
      "Cortex Search",
      "Advanced Cortex Agents",
      "Snowflake CoWork"
    ],
    "whoShouldJoin": [
      "Working professionals in data engineering, BI or analytics roles using or moving to Snowflake.",
      "Job seekers targeting Snowflake data engineer, analytics engineer or AI engineer roles.",
      "Developers and analysts who want to build AI features and agents on governed data."
    ],
    "requirements": [
      "A Snowflake trial or company account (Cortex AI features vary by cloud region; choose a supported region), solid SQL, and basic Python for Module 5."
    ],
    "modules": [
      {
        "id": "mod_course_snowflake_modelling_ai_1",
        "title": "Module 1: Snowflake Foundations and Data Loading",
        "duration": "6h 30m",
        "description": "Learn how Snowflake works and load structured, semi-structured and streaming data the way real projects do.",
        "lessons": [
          {
            "id": "les_course_snowflake_modelling_ai_1_1",
            "title": "1.1 Architecture",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Separate storage, compute (virtual warehouses) and cloud services; credits and cost control.",
            "description": "Separate storage, compute (virtual warehouses) and cloud services; credits and cost control.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_1_2",
            "title": "1.2 Objects and roles",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Databases, schemas, stages; role-based access control (RBAC) and least privilege.",
            "description": "Databases, schemas, stages; role-based access control (RBAC) and least privilege.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_1_3",
            "title": "1.3 Loading data",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "COPY INTO from stages, Snowpipe and Snowpipe Streaming for continuous loads.",
            "description": "COPY INTO from stages, Snowpipe and Snowpipe Streaming for continuous loads.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_1_4",
            "title": "1.4 Openflow",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Managed connectors (built on Apache NiFi) for databases, SaaS apps and unstructured files.",
            "description": "Managed connectors (built on Apache NiFi) for databases, SaaS apps and unstructured files.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_1_5",
            "title": "1.5 Semi-structured data",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "VARIANT, JSON and Parquet; FLATTEN and dot notation to query nested data.",
            "description": "VARIANT, JSON and Parquet; FLATTEN and dot notation to query nested data.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_1_6",
            "title": "1.6 Time travel and cloning",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Recover data, query history and create zero-copy clones for dev and test.",
            "description": "Recover data, query history and create zero-copy clones for dev and test.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_1_lab",
            "title": "1.7 Module 1 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 1.1  Set up and load data Goal: Create a project account structure and load files. Start a Snowflake trial; create a warehouse, database RAW and a role for the project.",
            "description": "Hands-On Labs LAB 1.1  Set up and load data Goal: Create a project account structure and load files. Start a Snowflake trial; create a warehouse, database RAW and a role for the project.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_snowflake_modelling_ai_2",
        "title": "Module 2: Data Modelling and Pipelines in Snowflake",
        "duration": "6h 30m",
        "description": "Design models that scale: dimensional and Data Vault designs, automated pipelines and a governed semantic layer.",
        "lessons": [
          {
            "id": "les_course_snowflake_modelling_ai_2_1",
            "title": "2.1 Layered architecture",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Raw, staging, core and mart layers (bronze, silver, gold) and naming standards.",
            "description": "Raw, staging, core and mart layers (bronze, silver, gold) and naming standards.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_2_2",
            "title": "2.2 Dimensional modelling",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Star schema, facts and dimensions, slowly changing dimensions (SCD Type 2) with MERGE.",
            "description": "Star schema, facts and dimensions, slowly changing dimensions (SCD Type 2) with MERGE.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_2_3",
            "title": "2.3 Data Vault 2.0",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Hubs, links and satellites for flexible, auditable enterprise models.",
            "description": "Hubs, links and satellites for flexible, auditable enterprise models.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_2_4",
            "title": "2.4 Table types and performance",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Permanent, transient, hybrid and Iceberg tables; clustering keys and search optimization.",
            "description": "Permanent, transient, hybrid and Iceberg tables; clustering keys and search optimization.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_2_5",
            "title": "2.5 Dynamic tables, streams and tasks",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Declarative incremental pipelines; change capture and scheduled jobs; dbt on Snowflake.",
            "description": "Declarative incremental pipelines; change capture and scheduled jobs; dbt on Snowflake.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_2_6",
            "title": "2.6 Semantic views",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Business names, facts, dimensions, metrics and relationships, defined once for BI and AI.",
            "description": "Business names, facts, dimensions, metrics and relationships, defined once for BI and AI.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_2_lab",
            "title": "2.7 Module 2 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 2.1  Star schema with SCD Type 2 Goal: Model sales data for reporting. Design DIM_CUSTOMER, DIM_PRODUCT, DIM_DATE and FACT_SALES.",
            "description": "Hands-On Labs LAB 2.1  Star schema with SCD Type 2 Goal: Model sales data for reporting. Design DIM_CUSTOMER, DIM_PRODUCT, DIM_DATE and FACT_SALES.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_snowflake_modelling_ai_3",
        "title": "Module 3: AI Functions, Semantic Views, Agents and MCP",
        "duration": "6h 30m",
        "description": "Add AI to data with SQL, give it business meaning with semantic views, and expose it to agents through MCP.",
        "lessons": [
          {
            "id": "les_course_snowflake_modelling_ai_3_1",
            "title": "3.1 Cortex AI functions",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "AI_COMPLETE, AI_CLASSIFY, AI_FILTER, AI_SENTIMENT and AI_AGG on whole tables with leading LLMs.",
            "description": "AI_COMPLETE, AI_CLASSIFY, AI_FILTER, AI_SENTIMENT and AI_AGG on whole tables with leading LLMs.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_2",
            "title": "3.2 Documents and multimodal",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "AI_PARSE_DOCUMENT, AI_EXTRACT, AI_TRANSCRIBE and images; AI_EMBED for similarity search.",
            "description": "AI_PARSE_DOCUMENT, AI_EXTRACT, AI_TRANSCRIBE and images; AI_EMBED for similarity search.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_3",
            "title": "3.3 Semantic views for AI",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Facts, dimensions, metrics, relationships, synonyms and descriptions that agents read to understand data.",
            "description": "Facts, dimensions, metrics, relationships, synonyms and descriptions that agents read to understand data.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_4",
            "title": "3.4 Verified queries and testing",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Trusted question-and-SQL pairs; test accuracy before agents rely on the view.",
            "description": "Trusted question-and-SQL pairs; test accuracy before agents rely on the view.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_5",
            "title": "3.5 Cortex Agents basics",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Instructions, orchestration and tools: Cortex Analyst on semantic views, Cortex Search and custom tools.",
            "description": "Instructions, orchestration and tools: Cortex Analyst on semantic views, Cortex Search and custom tools.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_6",
            "title": "3.6 Snowflake-managed MCP server",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "CREATE MCP SERVER exposes semantic views, search, agents, SQL and functions as governed tools.",
            "description": "CREATE MCP SERVER exposes semantic views, search, agents, SQL and functions as governed tools.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_7",
            "title": "3.7 MCP clients and security",
            "durationMinutes": 55,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Use Snowflake data from Claude, Cursor or other MCP clients; roles, least privilege and cost control.",
            "description": "Use Snowflake data from Claude, Cursor or other MCP clients; roles, least privilege and cost control.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_3_lab",
            "title": "3.8 Module 3 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 3.1  AI on customer feedback Goal: Turn free text into business insight with SQL. Load a table of 500 product reviews or support tickets.",
            "description": "Hands-On Labs LAB 3.1  AI on customer feedback Goal: Turn free text into business insight with SQL. Load a table of 500 product reviews or support tickets.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_snowflake_modelling_ai_4",
        "title": "Module 4: Cortex Search, Cortex Analyst and Talk-to-Your-Data",
        "duration": "6h 30m",
        "description": "Build assistants that answer questions from documents (RAG) and from tables (natural language to SQL) accurately.",
        "lessons": [
          {
            "id": "les_course_snowflake_modelling_ai_4_1",
            "title": "4.1 RAG basics",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Chunking, embeddings, hybrid (vector + keyword) retrieval and grounded answers.",
            "description": "Chunking, embeddings, hybrid (vector + keyword) retrieval and grounded answers.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_4_2",
            "title": "4.2 Cortex Search",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Create a managed search service on text columns with filters and automatic refresh.",
            "description": "Create a managed search service on text columns with filters and automatic refresh.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_4_3",
            "title": "4.3 Cortex Analyst",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "Natural language to SQL over semantic views with business definitions.",
            "description": "Natural language to SQL over semantic views with business definitions.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_4_4",
            "title": "4.4 Verified queries",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Add trusted example questions and SQL to improve accuracy.",
            "description": "Add trusted example questions and SQL to improve accuracy.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_4_5",
            "title": "4.5 Streamlit in Snowflake",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Build simple chat apps for business users on top of Search and Analyst.",
            "description": "Build simple chat apps for business users on top of Search and Analyst.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_4_6",
            "title": "4.6 Evaluation",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Test sets, answer accuracy, citations and AI observability for tuning.",
            "description": "Test sets, answer accuracy, citations and AI observability for tuning.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_4_lab",
            "title": "4.7 Module 4 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 4.1  Policy assistant with Cortex Search Goal: Answer questions from company documents. Parse HR or product policy PDFs and chunk the text into a table.",
            "description": "Hands-On Labs LAB 4.1  Policy assistant with Cortex Search Goal: Answer questions from company documents. Parse HR or product policy PDFs and chunk the text into a table.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      },
      {
        "id": "mod_course_snowflake_modelling_ai_5",
        "title": "Module 5: Cortex Agents, Snowflake CoWork and ML",
        "duration": "6h 30m",
        "description": "Build agents that plan and act across data and tools, use AI in daily development, and run ML in Snowflake.",
        "lessons": [
          {
            "id": "les_course_snowflake_modelling_ai_5_1",
            "title": "5.1 Advanced Cortex Agents",
            "durationMinutes": 25,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Multi-tool agents combining Analyst, Search, code execution and custom tools; evaluation and monitoring.",
            "description": "Multi-tool agents combining Analyst, Search, code execution and custom tools; evaluation and monitoring.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_5_2",
            "title": "5.2 Snowflake CoWork",
            "durationMinutes": 30,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Business-user agent workspace (formerly Snowflake Intelligence) with skills and connectors.",
            "description": "Business-user agent workspace (formerly Snowflake Intelligence) with skills and connectors.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_5_3",
            "title": "5.3 Snowflake CoCo",
            "durationMinutes": 35,
            "type": "reading",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "notes",
            "summary": "AI coding agent (formerly Cortex Code) for writing SQL, Python and pipelines.",
            "description": "AI coding agent (formerly Cortex Code) for writing SQL, Python and pipelines.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_5_4",
            "title": "5.4 External MCP connectors",
            "durationMinutes": 40,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Connect agents to systems such as Salesforce or Jira so they can take action, not just answer.",
            "description": "Connect agents to systems such as Salesforce or Jira so they can take action, not just answer.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_5_5",
            "title": "5.5 Snowflake ML",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Notebooks, Feature Store, Model Registry and model serving for predictions.",
            "description": "Notebooks, Feature Store, Model Registry and model serving for predictions.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_5_6",
            "title": "5.6 Governance and safety",
            "durationMinutes": 50,
            "type": "video",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "notesUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "video",
            "summary": "Horizon governance, row and column policies, guardrails and monitoring for AI.",
            "description": "Horizon governance, row and column policies, guardrails and monitoring for AI.",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Complete Syllabus (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Course Code Examples & Boilerplate",
                "type": "repo",
                "url": "https://github.com/amizent"
              },
              {
                "name": "AmIzent Interactive Cloud Practice Sandbox",
                "type": "sandbox",
                "url": "#"
              }
            ]
          },
          {
            "id": "les_course_snowflake_modelling_ai_5_lab",
            "title": "5.7 Module 5 Hands-On Lab",
            "durationMinutes": 45,
            "type": "lab",
            "videoUrl": "https://www.youtube-nocookie.com/embed/aircAruvnKk",
            "pdfUrl": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx",
            "contentType": "resource",
            "summary": "Hands-On Labs LAB 5.1  Sales and policy agent Goal: Combine structured and unstructured answers. Create a Cortex Agent with Cortex Analyst (sales semantic view) and Cortex Search (policies).",
            "description": "Hands-On Labs LAB 5.1  Sales and policy agent Goal: Combine structured and unstructured answers. Create a Cortex Agent with Cortex Analyst (sales semantic view) and Cortex Search (policies).",
            "resources": [
              {
                "name": "Snowflake Data Modelling and AI Lab Guide (DOCX)",
                "type": "pdf",
                "url": "/curriculum_docs/Snowflake_Modelling_AI_Curriculum.docx"
              },
              {
                "name": "Hands-on Cloud Lab Environment",
                "type": "sandbox",
                "url": "#"
              }
            ]
          }
        ]
      }
    ],
    "tags": [
      "Snowflake",
      "Data Modelling",
      "Cortex AI",
      "Cortex Search",
      "Agents",
      "Data Vault"
    ],
    "skillIqGain": 85,
    "featured": true,
    "status": "published",
    "eligibility": "Graduates, Students & Working Professionals",
    "createdDate": "Jan 2026",
    "updatedDate": "Nov 2026"
  }
];

export const INITIAL_ENROLLMENTS: LmsEnrollment[] = [
  {
    id: 'enr_1',
    userId: 'user_learner_ind',
    courseId: 'course_ai_agents',
    progressPercent: 72,
    status: 'in_progress',
    enrolledAt: '2026-02-01',
    lastAccessedAt: '2026-02-18',
    completedLessonIds: ['les_1_1', 'les_1_2']
  },
  {
    id: 'enr_2',
    userId: 'user_learner_ind',
    courseId: 'course_cloud_security',
    progressPercent: 45,
    status: 'in_progress',
    enrolledAt: '2026-02-10',
    lastAccessedAt: '2026-02-17',
    completedLessonIds: ['les_sec_1_1']
  },
  {
    id: 'enr_3',
    userId: 'user_learner_ind',
    courseId: 'course_clixie_interactive',
    progressPercent: 100,
    status: 'completed',
    enrolledAt: '2026-01-15',
    lastAccessedAt: '2026-01-29',
    completedLessonIds: ['les_clx_1_1'],
    certificateId: 'cert_amz_2026_8894'
  },
  {
    id: 'enr_4',
    userId: 'user_learner_corp',
    courseId: 'course_sap_s4hana',
    progressPercent: 88,
    status: 'in_progress',
    enrolledAt: '2026-02-02',
    lastAccessedAt: '2026-02-18',
    completedLessonIds: ['les_sap_1_1']
  }
];

export const INITIAL_CERTIFICATES: LmsCertificate[] = [
  {
    id: 'cert_amz_2026_8894',
    certificateNumber: 'AMZ-2026-8894-3441',
    courseId: 'course_clixie_interactive',
    courseTitle: 'Clixie-Grade Interactive AI Learning Engineering',
    category: 'Learning Tech & Frontend',
    recipientName: 'Jason Jones',
    recipientEmail: 'jason.jones@amizent.com',
    issueDate: 'January 29, 2026',
    gradeScore: 98.4,
    verificationCode: 'VERIFIED-AMZ-77A91-002',
    instructorName: 'Dr. Elena Rostova'
  },
  {
    id: 'cert_amz_2025_9912',
    certificateNumber: 'AMZ-2025-9912-1022',
    courseId: 'course_cloud_security',
    courseTitle: 'Enterprise Cloud Security & Zero-Trust Defense',
    category: 'Cybersecurity & Cloud',
    recipientName: 'Jason Jones',
    recipientEmail: 'jason.jones@amizent.com',
    issueDate: 'December 18, 2025',
    gradeScore: 96.0,
    verificationCode: 'VERIFIED-AMZ-99F12-004',
    instructorName: 'Sarah Jenkins'
  }
];

export const INITIAL_LIVE_CLASSES: LmsLiveClass[] = [
  {
    id: 'live_1',
    title: 'Live Lab: Agentic Memory & Vector Indexing at Scale',
    courseId: 'course_ai_agents',
    courseTitle: 'Autonomous Enterprise AI & Multi-Agent Systems',
    instructorName: 'Dr. Elena Rostova',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    scheduledAt: '2026-02-20T16:00:00Z',
    durationMinutes: 90,
    meetingLink: 'https://meet.amizent.com/live-agent-lab',
    status: 'upcoming',
    attendeesCount: 142
  },
  {
    id: 'live_2',
    title: 'Executive Workshop: SAP Clean-Core Migration Roadmaps',
    courseId: 'course_sap_s4hana',
    courseTitle: 'SAP S/4HANA Clean-Core Modernization & BTP',
    instructorName: 'Rajesh K. Mehta',
    instructorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    scheduledAt: '2026-02-22T14:30:00Z',
    durationMinutes: 60,
    meetingLink: 'https://meet.amizent.com/sap-clean-core',
    status: 'upcoming',
    attendeesCount: 88
  }
];

export const INITIAL_ASSESSMENTS: LmsAssessment[] = [
  {
    id: 'assess_cloud_arch',
    title: 'Skill IQ™: Enterprise Cloud Architecture',
    category: 'Cloud Engineering',
    benchmarkTarget: 'Top 5% of Global Engineers (280+)',
    questionsCount: 20,
    durationMinutes: 25,
    skillIqMax: 300,
    userBestScore: 284,
    status: 'verified',
    questions: [
      {
        id: 'q_c1',
        question: 'Which consistency model provides strictly linearizable reads across distributed AWS regions?',
        options: [
          'DynamoDB Eventual Consistency',
          'Aurora Global Database with Read Local Tokens',
          'DynamoDB Global Tables with Strong Consistency (single-region write)',
          'S3 Standard Transfer Acceleration'
        ],
        correctIndex: 2,
        explanation: 'DynamoDB supports strongly consistent reads within the replica region of active writes.'
      },
      {
        id: 'q_c2',
        question: 'What is the primary benefit of deploying AWS VPC Lattice over traditional transit gateway peering?',
        options: [
          'It eliminates the need for IP address management across accounts',
          'It replaces Docker container images',
          'It decreases disk storage requirements by 90%',
          'It encrypts optical cables in ocean trenches'
        ],
        correctIndex: 0,
        explanation: 'VPC Lattice provides service-to-service connectivity with built-in Layer 7 routing and IAM auth, abstracting away overlapping CIDRs.'
      }
    ]
  },
  {
    id: 'assess_ai_mastery',
    title: 'Skill IQ™: Autonomous AI & Agent Orchestration',
    category: 'Artificial Intelligence',
    benchmarkTarget: 'Enterprise Ready (260+)',
    questionsCount: 15,
    durationMinutes: 20,
    skillIqMax: 300,
    userBestScore: 265,
    status: 'verified',
    questions: [
      {
        id: 'q_ai_1',
        question: 'How do you prevent cyclic hallucination loops when an agent tool returns an error code?',
        options: [
          'Re-prompt with identical context 10 times',
          'Provide structured tool output with error classification and maximum retry budget',
          'Increase maximum tokens to 128,000',
          'Ignore the tool error and assume execution succeeded'
        ],
        correctIndex: 1,
        explanation: 'Structured error classification with deterministic retry budgets allows agents to recover safely.'
      }
    ]
  }
];

export const INITIAL_ASSIGNMENTS: LmsAssignment[] = [
  {
    id: 'asg_1',
    title: 'Capstone Project: Zero-Trust Terraform Module Architecture',
    courseTitle: 'Multi-Cloud Zero-Trust Architecture & Threat Modeling',
    dueDate: '2026-02-25',
    status: 'submitted',
    score: 95,
    maxScore: 100,
    submissionDate: '2026-02-16',
    instructorFeedback: 'Superb modular decomposition. The IAM policy boundary implementation complies cleanly with CIS Benchmark v2.0.'
  },
  {
    id: 'asg_2',
    title: 'Multi-Agent MCP Server Implementation in TypeScript',
    courseTitle: 'Autonomous Enterprise AI & Multi-Agent Systems',
    dueDate: '2026-03-02',
    status: 'pending',
    maxScore: 100
  }
];

export const INITIAL_ORGANIZATIONS: LmsOrganization[] = [
  {
    id: 'org_apex_global',
    name: 'Apex Global Enterprises',
    domain: 'apexglobal.com',
    tier: 'Global S/4HANA Clean-Core',
    allocatedSeats: 500,
    usedSeats: 342,
    activeLearnersCount: 298,
    departments: ['dept_cloud_infra', 'dept_ai_automation', 'dept_sap_erp'],
    contactEmail: 'workforce@apexglobal.com'
  },
  {
    id: 'org_summit_tech',
    name: 'Summit Health Technologies',
    domain: 'summithealth.io',
    tier: 'Enterprise Growth',
    allocatedSeats: 150,
    usedSeats: 124,
    activeLearnersCount: 110,
    departments: ['dept_health_data', 'dept_compliance'],
    contactEmail: 'talent@summithealth.io'
  }
];

export const INITIAL_DEPARTMENTS: LmsDepartment[] = [
  {
    id: 'dept_cloud_infra',
    name: 'Cloud & Infrastructure Services',
    orgId: 'org_apex_global',
    managerName: 'Sarah Jenkins',
    managerEmail: 'sarah.j@apexglobal.com',
    memberCount: 128,
    averageSkillIq: 272,
    courseCompletionRate: 84.6
  },
  {
    id: 'dept_ai_automation',
    name: 'AI & Autonomous Automation',
    orgId: 'org_apex_global',
    managerName: 'David Zhang',
    managerEmail: 'd.zhang@apexglobal.com',
    memberCount: 94,
    averageSkillIq: 286,
    courseCompletionRate: 91.2
  },
  {
    id: 'dept_sap_erp',
    name: 'Enterprise SAP Architecture',
    orgId: 'org_apex_global',
    managerName: 'Kavita Raman',
    managerEmail: 'k.raman@apexglobal.com',
    memberCount: 120,
    averageSkillIq: 268,
    courseCompletionRate: 79.4
  }
];

export const INITIAL_NOTIFICATIONS: LmsNotification[] = [
  {
    id: 'notif_1',
    title: 'New Live Class Scheduled',
    message: 'Dr. Elena Rostova scheduled "Live Lab: Agentic Memory" for Feb 20 at 4:00 PM UTC.',
    timestamp: '10 minutes ago',
    type: 'live',
    isRead: false
  },
  {
    id: 'notif_2',
    title: 'Assignment Graded',
    message: 'Your Zero-Trust Terraform Module was graded 95/100 by Sarah Jenkins.',
    timestamp: '2 hours ago',
    type: 'grade',
    isRead: false
  },
  {
    id: 'notif_3',
    title: 'Skill Pass Verified',
    message: 'Certificate AMZ-2026-8894 is now verified and added to your public credential badge.',
    timestamp: '1 day ago',
    type: 'course',
    isRead: true
  }
];

export const INITIAL_LEARNING_PATHS: LmsLearningPath[] = [
  {
    id: 'path_ai_architect',
    title: 'Enterprise AI & Autonomous Agent Architect',
    description: 'Master multi-agent orchestration, function calling, stateful graphs with LangGraph, and enterprise RAG governance.',
    targetRole: 'Lead AI Engineer / Solutions Architect',
    skills: ['LangGraph', 'Autonomous Agents', 'Vector Databases', 'Prompt Engineering', 'Model Routing'],
    courseCount: 4,
    durationHours: 64,
    level: 'Advanced',
    format: 'blended',
    enrolled: true,
    progressPercent: 45,
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 01 – Foundation & LLM Architecture',
        description: 'Core transformer mechanics, context windows, and modern inference pipelines.',
        completionStatus: 'completed',
        courses: [
          { id: 'c_p1_1', title: 'Deep Foundations of Modern LLMs', duration: '12h', completed: true, locked: false },
          { id: 'c_p1_2', title: 'Vector Embeddings & Semantic Indexing', duration: '10h', completed: true, locked: false }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 02 – Agentic Tool Calling & Function Execution',
        description: 'Connecting LLMs to enterprise APIs, tool registries, and real-time execution sandboxes.',
        completionStatus: 'in_progress',
        courses: [
          { id: 'course_ai_agents', title: 'Autonomous AI Agents & Multi-Agent LangGraph Systems', duration: '18h', completed: false, locked: false }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 03 – Enterprise RAG & Hybrid Search',
        description: 'Production vector search, rerankers, semantic cache, and compliance guardrails.',
        completionStatus: 'available',
        courses: [
          { id: 'c_p3_1', title: 'Hybrid RAG with Milvus & Elasticsearch', duration: '14h', completed: false, locked: false }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 04 – Practical Capstone Projects',
        description: 'Deploying autonomous multi-agent systems into regulated Kubernetes clusters.',
        completionStatus: 'locked',
        courses: [
          { id: 'c_p4_1', title: 'Autonomous Production Agent Sandbox Deployment', duration: '10h', completed: false, locked: true }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 05 – Final Certification Assessment',
        description: 'Rigorous panel-validated Skill IQ verification and live code evaluation.',
        completionStatus: 'locked',
        courses: [
          { id: 'c_p5_1', title: 'AmIzent Certified AI Architect Comprehensive Defense', duration: '4h', completed: false, locked: true }
        ]
      }
    ]
  },
  {
    id: 'path_cloud_security',
    title: 'Zero Trust DevSecOps & Multi-Cloud Defense',
    description: 'End-to-end security automation across AWS, GCP and Azure with Terraform, OIDC, and runtime eBPF defense.',
    targetRole: 'Senior Cloud Security Architect',
    skills: ['Zero Trust', 'Terraform', 'Kubernetes Security', 'AWS IAM', 'eBPF'],
    courseCount: 3,
    durationHours: 48,
    level: 'Enterprise',
    format: 'self_paced',
    enrolled: false,
    progressPercent: 0,
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 01 – Zero Trust Core Tenets',
        description: 'Identity perimeter, least privilege, and continuous verification.',
        completionStatus: 'available',
        courses: [
          { id: 'course_cloud_security', title: 'Zero-Trust Cloud Architecture & DevSecOps Engineering', duration: '16h', completed: false, locked: false }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 02 – Multi-Cloud Container Security',
        description: 'Runtime protection, image signing, and CIS benchmark policy-as-code.',
        completionStatus: 'locked',
        courses: [
          { id: 'c_cs_2', title: 'Container Security & Policy as Code with OPA Gatekeeper', duration: '18h', completed: false, locked: true }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 03 – Capstone & Threat Defense Simulator',
        description: 'Live incident simulation and automated mitigation playbooks.',
        completionStatus: 'locked',
        courses: [
          { id: 'c_cs_3', title: 'Multi-Region Breach Simulation Defense Lab', duration: '14h', completed: false, locked: true }
        ]
      }
    ]
  },
  {
    id: 'path_sap_clean_core',
    title: 'SAP S/4HANA Clean-Core Modernization Specialist',
    description: 'Architecting modern cloud-compliant ERP extensions on SAP BTP without modifying the core digital heartbeat.',
    targetRole: 'SAP Enterprise Architect',
    skills: ['SAP S/4HANA', 'Clean-Core', 'SAP BTP', 'Side-by-side Extensibility', 'Event Mesh'],
    courseCount: 3,
    durationHours: 42,
    level: 'Advanced',
    format: 'blended',
    enrolled: true,
    progressPercent: 78,
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 01 – Clean-Core Principles & Assessment',
        description: 'Custom code deprecation and modern API-first integration patterns.',
        completionStatus: 'completed',
        courses: [
          { id: 'course_sap_s4hana', title: 'Applexus S/4HANA Cloud: Clean-Core Implementation & BTP Integration', duration: '14h', completed: true, locked: false }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 02 – SAP BTP Side-by-Side Application Development',
        description: 'Deploying cloud-native microservices consuming SAP standard APIs.',
        completionStatus: 'in_progress',
        courses: [
          { id: 'c_sap_2', title: 'CAP Framework & Event-Driven Architecture on SAP BTP', duration: '16h', completed: false, locked: false }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 03 – Final Enterprise Project & Certification',
        description: 'Production cutover and zero-modification extensibility audit.',
        completionStatus: 'available',
        courses: [
          { id: 'c_sap_3', title: 'Clean-Core Cloud Certification Assessment', duration: '12h', completed: false, locked: false }
        ]
      }
    ]
  }
];

export const INITIAL_CALENDAR_EVENTS: LmsCalendarEvent[] = [
  {
    id: 'cal_1',
    title: 'Live Lab: Multi-Agent Architecture with LangGraph',
    category: 'live_class',
    date: '2026-02-20',
    startTime: '10:00',
    endTime: '11:30',
    timeZone: 'UTC',
    courseTitle: 'Autonomous AI Agents',
    instructorName: 'Dr. Elena Rostova',
    description: 'Hands-on lab deploying state graphs, human-in-the-loop approvals, and external vector tool integrations.',
    meetingUrl: 'https://meet.amizent.com/live/langgraph-lab-101',
    reminderMinutes: 15,
    isPersonal: false
  },
  {
    id: 'cal_2',
    title: 'Skill IQ Assessment Deadline: Cloud Security',
    category: 'assessment',
    date: '2026-02-22',
    startTime: '14:00',
    endTime: '15:00',
    timeZone: 'UTC',
    courseTitle: 'Zero-Trust Cloud Architecture',
    instructorName: 'Sarah Jenkins',
    description: 'Quarterly adaptive benchmark to assess Terraform zero-trust proficiency.',
    reminderMinutes: 30,
    isPersonal: false
  },
  {
    id: 'cal_3',
    title: 'Assignment Submission: Agent State Machine Diagram',
    category: 'assignment',
    date: '2026-02-24',
    startTime: '23:59',
    endTime: '23:59',
    timeZone: 'UTC',
    courseTitle: 'Autonomous AI Agents',
    description: 'Upload your mermaid or PDF workflow diagram with conditional routing nodes.',
    reminderMinutes: 60,
    isPersonal: false
  },
  {
    id: 'cal_4',
    title: 'Personal Study: Read LangGraph Checkpointing Docs',
    category: 'personal',
    date: '2026-02-19',
    startTime: '18:00',
    endTime: '19:30',
    timeZone: 'UTC',
    description: 'Review Postgres checkpointer implementation and memory retention schemas.',
    reminderMinutes: 10,
    isPersonal: true
  },
  {
    id: 'cal_5',
    title: 'S/4HANA Clean-Core Migration Office Hours',
    category: 'live_class',
    date: '2026-02-25',
    startTime: '16:00',
    endTime: '17:00',
    timeZone: 'UTC',
    courseTitle: 'Applexus S/4HANA Cloud',
    instructorName: 'Marcus Thorne',
    description: 'Open Q&A on side-by-side extensibility and custom code remediation.',
    meetingUrl: 'https://meet.amizent.com/live/clean-core-office-hours',
    reminderMinutes: 15,
    isPersonal: false
  }
];

export const INITIAL_ACHIEVEMENTS: LmsAchievement[] = [
  {
    id: 'ach_1',
    title: '14-Day Learning Streak',
    description: 'Logged into AmIzent LMS and completed at least one lesson daily for 14 continuous days.',
    category: 'streak',
    badgeIcon: 'Flame',
    unlockCondition: 'Learn 14 consecutive days',
    earned: true,
    earnedDate: 'Feb 16, 2026',
    progressPercent: 100
  },
  {
    id: 'ach_2',
    title: 'Skill IQ Champion (280+)',
    description: 'Scored in the top 5% of global enterprise engineers on panel-validated Skill IQ telemetry.',
    category: 'skill',
    badgeIcon: 'Award',
    unlockCondition: 'Attain 280+ Skill IQ',
    earned: true,
    earnedDate: 'Feb 10, 2026',
    progressPercent: 100
  },
  {
    id: 'ach_3',
    title: 'Clean-Core Certified Practitioner',
    description: 'Successfully passed all module evaluations for SAP S/4HANA side-by-side extensibility.',
    category: 'course',
    badgeIcon: 'ShieldCheck',
    unlockCondition: 'Complete Clean-Core track',
    earned: true,
    earnedDate: 'Jan 28, 2026',
    progressPercent: 100
  },
  {
    id: 'ach_4',
    title: '100 Learning Hours Veteran',
    description: 'Invested over 100 verified hands-on hours across interactive video lessons and labs.',
    category: 'hours',
    badgeIcon: 'Clock',
    unlockCondition: 'Accumulate 100 hours of study time',
    earned: false,
    progressPercent: 48
  },
  {
    id: 'ach_5',
    title: 'Assessment Perfectionist',
    description: 'Achieved a 100% first-attempt score on any comprehensive capstone assessment.',
    category: 'excellence',
    badgeIcon: 'Sparkles',
    unlockCondition: 'Score 100% on a final exam',
    earned: false,
    progressPercent: 85
  },
  {
    id: 'ach_6',
    title: 'Peer Mentorship Vanguard',
    description: 'Authored 10 verified answers voted helpful by cohort members in the discussion forum.',
    category: 'skill',
    badgeIcon: 'Users',
    unlockCondition: 'Receive 10 upvoted community answers',
    earned: false,
    progressPercent: 60
  }
];

export const INITIAL_DISCUSSIONS: LmsDiscussion[] = [
  {
    id: 'disc_1',
    title: 'How to handle state persistence in multi-agent LangGraph with Redis vs Postgres?',
    authorName: 'Alex Mercer',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120',
    courseTitle: 'Autonomous AI Agents',
    category: 'Architecture',
    previewText: 'When scaling agent swarms with multiple human-in-the-loop checkpoints, is Postgres checkpointer sufficient or does Redis cluster provide lower latency?',
    content: 'We are currently deploying an enterprise agent pipeline where multiple subagents query vector stores and pause for manager approval. I am comparing AsyncPostgresSaver vs RedisSaver for durability across Kubernetes pod restarts.',
    repliesCount: 6,
    viewsCount: 284,
    likesCount: 19,
    createdDate: 'Yesterday at 3:45 PM',
    isPinned: true,
    isFollowing: true,
    replies: [
      {
        id: 'rep_1',
        authorName: 'Dr. Elena Rostova',
        authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120',
        createdDate: 'Yesterday at 5:12 PM',
        content: 'Great question Alex! In production, AsyncPostgresSaver is ideal for long-lived human approval pauses that span hours or days. Redis is faster for sub-second agent loops. We actually use a hybrid pattern covered in Module 4.',
        likesCount: 12
      },
      {
        id: 'rep_2',
        authorName: 'Jason Jones',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
        createdDate: 'Today at 9:30 AM',
        content: 'Thanks Dr. Elena! I implemented the Postgres checkpointer in yesterday lab and verified that memory persists cleanly across node recycling.',
        likesCount: 4
      }
    ]
  },
  {
    id: 'disc_2',
    title: 'Best practices for Clean-Core S/4HANA custom BAPIs migration to OData V4',
    authorName: 'Kavita Raman',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    courseTitle: 'Applexus S/4HANA Cloud',
    category: 'Enterprise ERP',
    previewText: 'Looking for advice on wrapping legacy ECC custom tables using RAP (RESTful Application Programming) on BTP.',
    content: 'We are executing an ECC to S/4HANA private cloud migration. Any tips on deprecating direct table reads and exposing clean CDS views with transactional capability?',
    repliesCount: 3,
    viewsCount: 165,
    likesCount: 8,
    createdDate: '2 days ago',
    isPinned: false,
    isFollowing: false,
    replies: [
      {
        id: 'rep_3',
        authorName: 'Marcus Thorne',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
        createdDate: 'Yesterday at 11:00 AM',
        content: 'Always define CDS custom entities on BTP and use the SAP Cloud SDK to consume the standard APIs. Never touch core database schemas directly.',
        likesCount: 7
      }
    ]
  },
  {
    id: 'disc_3',
    title: 'OIDC Federation vs AWS IAM Roles Anywhere for on-premise Kubernetes pods',
    authorName: 'David Zhang',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    courseTitle: 'Zero-Trust Cloud Architecture',
    category: 'Security',
    previewText: 'Which credential broker provides cleaner audit trails and zero secret exposure in CI/CD runners?',
    content: 'Comparing GitHub Actions OIDC with SPIFFE/SPIRE for workload identity federation into AWS and Azure.',
    repliesCount: 4,
    viewsCount: 210,
    likesCount: 14,
    createdDate: '3 days ago',
    isPinned: false,
    isFollowing: true,
    replies: []
  }
];

export const INITIAL_USER_PROFILE: LmsUserProfileData = {
  fullName: 'Jason Jones',
  displayName: 'Jason J.',
  email: 'jason.jones@amizent.com',
  phone: '+1 (555) 349-8201',
  location: 'San Francisco, CA',
  country: 'United States',
  bio: 'Senior Cloud Engineer & AI Solutions Architect passionate about autonomous agent orchestration, zero-trust cloud infrastructure, and modern enterprise upskilling.',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  jobTitle: 'Lead Cloud & AI Architect',
  company: 'AmIzent Tech Services',
  industry: 'Enterprise Technology & Cloud Services',
  experienceLevel: 'Senior / Lead (8+ Years)',
  professionalBio: 'Specializing in high-throughput distributed systems, LangGraph agent deployment, Terraform multi-cloud zero-trust automation, and SAP S/4HANA clean-core architecture.',
  linkedinUrl: 'https://linkedin.com/in/jasonjones-cloud',
  portfolioUrl: 'https://jasonjones.dev',
  skills: [
    'Autonomous AI Agents', 
    'LangGraph', 
    'Terraform & IaC', 
    'AWS Cloud Architecture', 
    'Kubernetes Security', 
    'SAP BTP', 
    'Zero-Trust Architecture', 
    'Python & TypeScript'
  ],
  interests: [
    'Agentic Workflow Automation',
    'Enterprise LLM Fine-Tuning',
    'Quantum-Safe Cryptography',
    'eBPF Cloud Defense',
    'Clean-Core SAP Modernization'
  ],
  goals: [
    'Attain 300/300 Skill IQ in Autonomous AI Systems by Q2 2026',
    'Complete the Certified Enterprise AI Architect track',
    'Mentor 25 junior engineers in the AmIzent cohort community'
  ],
  orgDetails: {
    orgName: 'AmIzent Tech Services',
    department: 'Cloud & AI Innovation Lab',
    employeeId: 'AMZ-8849',
    designation: 'Principal Solutions Architect',
    manager: 'Dr. Alistair Vance'
  }
};

export const INITIAL_USER_SETTINGS: LmsUserSettingsData = {
  defaultView: 'overview',
  preferredFormat: 'blended',
  preferredLanguage: 'English (US)',
  weeklyGoalHours: 15,
  defaultCalendarView: 'month',
  twoFactorEnabled: true,
  lastPasswordChange: 'Jan 15, 2026',
  notifications: {
    courseUpdates: true,
    liveClassReminders: true,
    assessmentDeadlines: true,
    assignmentDeadlines: true,
    certificates: true,
    digestFrequency: 'immediate'
  },
  privacy: {
    profileVisibility: 'public',
    showActivity: true,
    showAchievements: true
  },
  supportTickets: [
    {
      id: 'TICK-9021',
      subject: 'Lab Sandbox Cloud Environment Timeout Issue',
      category: 'Hands-on Labs',
      description: 'The Terraform VPC sandbox session expired 10 minutes earlier than scheduled during the transit gateway module.',
      status: 'resolved',
      date: 'Feb 12, 2026'
    },
    {
      id: 'TICK-9045',
      subject: 'Credential Verification URL for LinkedIn Integration',
      category: 'Certifications',
      description: 'Requested verification code format confirmation for adding AMZ-2026-8894 badge to LinkedIn profile.',
      status: 'resolved',
      date: 'Feb 15, 2026'
    }
  ]
};

export const INITIAL_WHATSAPP_GROUPS: LmsWhatsAppGroup[] = [
  {
    "id": "wag_1",
    "courseId": "course_ai_agents",
    "courseTitle": "AI Engineering and Forward Deployed Engineering",
    "groupName": "AmIzent AI Engineering and Forward Deployed Engineering Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_ai_agents",
    "description": "Official doubt clearing, syllabus resources, and live session updates for AI Engineering and Forward Deployed Engineering.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_2",
    "courseId": "course_databricks_genai",
    "courseTitle": "Data Engineering and Generative AI on Databricks",
    "groupName": "AmIzent Data Engineering and Generative AI on Databricks Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_databricks_genai",
    "description": "Official doubt clearing, syllabus resources, and live session updates for Data Engineering and Generative AI on Databricks.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_3",
    "courseId": "course_genai_practitioner",
    "courseTitle": "From Prompts to Agents with Claude and OpenAI",
    "groupName": "AmIzent From Prompts to Agents with Claude and OpenAI Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_genai_practitioner",
    "description": "Official doubt clearing, syllabus resources, and live session updates for From Prompts to Agents with Claude and OpenAI.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_4",
    "courseId": "course_sap_analytics_cloud",
    "courseTitle": "SAP Analytics Cloud: Reporting and Planning",
    "groupName": "AmIzent SAP Analytics Cloud Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_sap_analytics_cloud",
    "description": "Official doubt clearing, syllabus resources, and live session updates for SAP Analytics Cloud: Reporting and Planning.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_5",
    "courseId": "course_sap_datasphere",
    "courseTitle": "SAP Business Data Cloud and SAP Datasphere",
    "groupName": "AmIzent SAP Business Data Cloud and SAP Datasphere Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_sap_datasphere",
    "description": "Official doubt clearing, syllabus resources, and live session updates for SAP Business Data Cloud and SAP Datasphere.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_6",
    "courseId": "course_sap_joule_business_ai",
    "courseTitle": "SAP Joule Studio and SAP Business AI",
    "groupName": "AmIzent SAP Joule Studio and SAP Business AI Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_sap_joule_business_ai",
    "description": "Official doubt clearing, syllabus resources, and live session updates for SAP Joule Studio and SAP Business AI.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_7",
    "courseId": "course_sap_s4hana",
    "courseTitle": "S/4HANA Embedded Analytics with CDS Views",
    "groupName": "AmIzent S/4HANA Embedded Analytics with CDS Views Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_sap_s4hana",
    "description": "Official doubt clearing, syllabus resources, and live session updates for S/4HANA Embedded Analytics with CDS Views.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  },
  {
    "id": "wag_8",
    "courseId": "course_snowflake_modelling_ai",
    "courseTitle": "Snowflake Data Modelling and AI",
    "groupName": "AmIzent Snowflake Data Modelling and AI Cohort",
    "inviteUrl": "https://chat.whatsapp.com/invite/AmIzentOfficial_course_snowflake_modelling_ai",
    "description": "Official doubt clearing, syllabus resources, and live session updates for Snowflake Data Modelling and AI.",
    "status": "active",
    "createdDate": "15 Feb 2026"
  }
];

export const INITIAL_ADMIN_ACTIVITIES: LmsAdminActivity[] = [
  {
    id: 'act_1',
    type: 'course_published',
    title: 'New Course Published',
    description: 'Autonomous Enterprise AI & Multi-Agent Systems published and made live on student portal.',
    timestamp: 'Just now',
    adminName: 'Admin Team'
  },
  {
    id: 'act_2',
    type: 'course_updated',
    title: 'Course Curriculum Updated',
    description: 'Added 4 new chapters to Autonomous Enterprise AI module.',
    timestamp: '2 hours ago',
    adminName: 'Lead Instructor'
  },
  {
    id: 'act_3',
    type: 'whatsapp_added',
    title: 'WhatsApp Group Linked',
    description: 'Added official WhatsApp group link for SAP S/4HANA Clean-Core cohort.',
    timestamp: 'Yesterday',
    adminName: 'Admin Team'
  },
  {
    id: 'act_4',
    type: 'student_enrolled',
    title: 'New Batch Enrollment Approved',
    description: '24 corporate students enrolled into Zero-Trust Cloud & DevSecOps track.',
    timestamp: '2 days ago',
    adminName: 'Super Admin'
  }
];

export const INITIAL_BATCHES: LmsBatch[] = [
  {
    id: 'batch_ai_1',
    courseId: 'course_ai_agents',
    batchName: 'Weekend Live Cohort (Batch 26-W)',
    schedulePattern: 'Sat & Sun • 10:00 AM - 1:00 PM IST',
    startDate: '2026-03-07',
    endDate: '2026-05-16',
    totalSeats: 30,
    occupiedSeats: 22,
    status: 'filling_fast'
  },
  {
    id: 'batch_ai_2',
    courseId: 'course_ai_agents',
    batchName: 'Evening Fast-Track (Batch 26-E)',
    schedulePattern: 'Mon, Wed, Fri • 8:00 PM - 10:00 PM IST',
    startDate: '2026-03-16',
    endDate: '2026-05-08',
    totalSeats: 25,
    occupiedSeats: 14,
    status: 'open'
  },
  {
    id: 'batch_cloud_1',
    courseId: 'course_cloud_security',
    batchName: 'Global DevSecOps Cohort (Batch 14-G)',
    schedulePattern: 'Saturdays • 2:00 PM - 6:00 PM IST',
    startDate: '2026-03-14',
    endDate: '2026-05-30',
    totalSeats: 35,
    occupiedSeats: 31,
    status: 'filling_fast'
  },
  {
    id: 'batch_sap_1',
    courseId: 'course_sap_s4hana',
    batchName: 'Enterprise Clean-Core Sprint (Batch 09-E)',
    schedulePattern: 'Sat & Sun • 4:00 PM - 7:00 PM IST',
    startDate: '2026-03-21',
    endDate: '2026-06-06',
    totalSeats: 20,
    occupiedSeats: 12,
    status: 'open'
  },
  {
    id: 'batch_snowflake_1',
    courseId: 'course_snowflake_modelling_ai',
    batchName: 'Data Architecture Cohort (Batch 05-D)',
    schedulePattern: 'Tue & Thu • 7:30 PM - 9:30 PM IST',
    startDate: '2026-03-10',
    endDate: '2026-05-05',
    totalSeats: 25,
    occupiedSeats: 24,
    status: 'filling_fast'
  }
];

export const INITIAL_ORDERS: LmsOrder[] = [
  {
    id: 'ord_amz_2601',
    userId: 'user_learner_ind',
    courseId: 'course_ai_agents',
    courseTitle: 'AI Engineering and Forward Deployed Engineering',
    batchId: 'batch_ai_1',
    batchName: 'Weekend Live Cohort (Batch 26-W)',
    amount: 24999,
    currency: 'INR',
    status: 'PAID',
    gateway: 'RAZORPAY',
    couponCode: 'AMZ2026',
    discountAmount: 5000,
    taxAmount: 3813,
    invoiceNumber: 'INV-2026-0101',
    createdAt: '2026-02-20T14:32:00Z'
  },
  {
    id: 'ord_amz_2602',
    userId: 'user_learner_ind',
    courseId: 'course_cloud_security',
    courseTitle: 'Zero-Trust Cloud & DevSecOps Architecture',
    amount: 18999,
    currency: 'INR',
    status: 'PAID',
    gateway: 'RAZORPAY',
    discountAmount: 0,
    taxAmount: 2898,
    invoiceNumber: 'INV-2026-0102',
    createdAt: '2026-02-22T09:15:00Z'
  },
  {
    id: 'ord_amz_2603',
    userId: 'user_learner_corp',
    courseId: 'course_sap_s4hana',
    courseTitle: 'SAP S/4HANA Clean-Core Cloud Architecture',
    batchId: 'batch_sap_1',
    batchName: 'Enterprise Clean-Core Sprint (Batch 09-E)',
    amount: 499,
    currency: 'USD',
    status: 'PAID',
    gateway: 'STRIPE',
    couponCode: 'WELCOME10',
    discountAmount: 50,
    taxAmount: 0,
    invoiceNumber: 'INV-2026-0103',
    createdAt: '2026-02-23T11:45:00Z'
  },
  {
    id: 'ord_amz_2604',
    userId: 'user_learner_corp',
    courseId: 'course_snowflake_modelling_ai',
    courseTitle: 'Snowflake Data Modelling and AI Architecture',
    amount: 399,
    currency: 'USD',
    status: 'PAID',
    gateway: 'STRIPE',
    discountAmount: 0,
    taxAmount: 0,
    invoiceNumber: 'INV-2026-0104',
    createdAt: '2026-02-24T16:20:00Z'
  },
  {
    id: 'ord_amz_2605',
    userId: 'user_learner_ind',
    courseId: 'course_live_genai',
    courseTitle: 'Enterprise Generative AI & Autonomous Agent Systems',
    amount: 29999,
    currency: 'INR',
    status: 'PENDING',
    gateway: 'RAZORPAY',
    discountAmount: 3000,
    taxAmount: 4118,
    createdAt: '2026-02-27T08:10:00Z',
    expiresAt: '2026-02-27T08:40:00Z'
  }
];

export const INITIAL_INVOICES: LmsInvoice[] = [
  {
    id: 'inv_101',
    invoiceNumber: 'INV-2026-0101',
    orderId: 'ord_amz_2601',
    userId: 'user_learner_ind',
    studentName: 'Jason Jones',
    studentEmail: 'jason.jones@amizent.com',
    courseTitle: 'AI Engineering and Forward Deployed Engineering',
    amount: 24999,
    currency: 'INR',
    taxRatePercent: 18,
    taxAmount: 3813,
    issueDate: '2026-02-20',
    pdfUrl: '#invoice-2026-0101',
    status: 'ISSUED'
  },
  {
    id: 'inv_102',
    invoiceNumber: 'INV-2026-0102',
    orderId: 'ord_amz_2602',
    userId: 'user_learner_ind',
    studentName: 'Jason Jones',
    studentEmail: 'jason.jones@amizent.com',
    courseTitle: 'Zero-Trust Cloud & DevSecOps Architecture',
    amount: 18999,
    currency: 'INR',
    taxRatePercent: 18,
    taxAmount: 2898,
    issueDate: '2026-02-22',
    pdfUrl: '#invoice-2026-0102',
    status: 'ISSUED'
  },
  {
    id: 'inv_103',
    invoiceNumber: 'INV-2026-0103',
    orderId: 'ord_amz_2603',
    userId: 'user_learner_corp',
    studentName: 'Sophia Chen',
    studentEmail: 'sophia.chen@apexglobal.com',
    courseTitle: 'SAP S/4HANA Clean-Core Cloud Architecture',
    amount: 499,
    currency: 'USD',
    taxRatePercent: 0,
    taxAmount: 0,
    issueDate: '2026-02-23',
    pdfUrl: '#invoice-2026-0103',
    status: 'ISSUED'
  },
  {
    id: 'inv_104',
    invoiceNumber: 'INV-2026-0104',
    orderId: 'ord_amz_2604',
    userId: 'user_learner_corp',
    studentName: 'Sophia Chen',
    studentEmail: 'sophia.chen@apexglobal.com',
    courseTitle: 'Snowflake Data Modelling and AI Architecture',
    amount: 399,
    currency: 'USD',
    taxRatePercent: 0,
    taxAmount: 0,
    issueDate: '2026-02-24',
    pdfUrl: '#invoice-2026-0104',
    status: 'ISSUED'
  }
];

export const INITIAL_REFUNDS: LmsRefundRequest[] = [
  {
    id: 'ref_amz_01',
    orderId: 'ord_amz_2602',
    userId: 'user_learner_ind',
    studentName: 'Jason Jones',
    studentEmail: 'jason.jones@amizent.com',
    courseTitle: 'Zero-Trust Cloud & DevSecOps Architecture',
    amount: 18999,
    currency: 'INR',
    reason: 'Transferred by employer to an alternate cybersecurity cohort schedule.',
    eligibilityCheck: {
      daysSinceOrder: 5,
      progressPercent: 8,
      eligible: true
    },
    status: 'PENDING',
    requestedAt: '2026-02-26T10:14:00Z'
  }
];

