import { LearningPath } from '../types';

export const learningPathsData: LearningPath[] = [
  {
    "id": "ai-engineering-fde",
    "title": "AI Engineering and Forward Deployed Engineering",
    "level": "Advanced",
    "category": "Artificial Intelligence",
    "description": "Build production AI systems: LLM APIs, RAG, multi-agent systems with MCP, evaluation, guardrails, security, and forward deployed customer implementation.",
    "technologies": [
      "Python",
      "LLM APIs",
      "RAG",
      "MCP (Model Context Protocol)",
      "Evals",
      "Docker",
      "LLMOps"
    ],
    "durationWeeks": "8-10 Weeks",
    "learningStages": [
      {
        "stage": "Foundations",
        "details": "Call major LLM APIs, model selection, structured output, and latency/cost control."
      },
      {
        "stage": "Context & RAG",
        "details": "Advanced RAG pipelines, chunking, embeddings, hybrid search, and citation mechanisms."
      },
      {
        "stage": "Agents & MCP",
        "details": "Agent planning loops, tool use, Model Context Protocol integration, and human-in-the-loop."
      },
      {
        "stage": "FDE & Deployment",
        "details": "Enterprise delivery as an FDE, turning AI concepts into reliable production systems."
      }
    ],
    "skillsAcquired": [
      "AI Engineering",
      "Forward Deployed Engineering",
      "MCP Servers",
      "RAG Architecture",
      "LLMOps & Evals"
    ]
  },
  {
    "id": "databricks-data-genai",
    "title": "Data Engineering and Generative AI on Databricks",
    "level": "Advanced",
    "category": "Data & AI Engineering",
    "description": "From lakehouse foundations to production pipelines and GenAI applications on Databricks: Spark, Delta Lake, Unity Catalog, and RAG.",
    "technologies": [
      "Databricks",
      "Apache Spark",
      "Delta Lake",
      "Unity Catalog",
      "Genie",
      "Medallion Architecture"
    ],
    "durationWeeks": "10-12 Weeks",
    "learningStages": [
      {
        "stage": "Platform & Lakehouse",
        "details": "Databricks workspace, Spark core, Delta Lake transactions, and table optimization."
      },
      {
        "stage": "Medallion Pipeline",
        "details": "Ingest raw data and refine through bronze, silver, and gold analytical layers."
      },
      {
        "stage": "Governance & BI",
        "details": "Secure data with Unity Catalog, write SQL analytics, and power dashboards with Genie."
      },
      {
        "stage": "GenAI & Agents",
        "details": "Build RAG assistants, vector search, and AI agents directly on governed Databricks data."
      }
    ],
    "skillsAcquired": [
      "Apache Spark & Delta Lake",
      "Unity Catalog Governance",
      "Lakehouse Architecture",
      "Databricks GenAI"
    ]
  },
  {
    "id": "genai-practitioner",
    "title": "Generative AI Practitioner: Claude & OpenAI",
    "level": "Intermediate",
    "category": "Artificial Intelligence",
    "description": "From understanding generative AI to building tools, skills, agents, and integrations with Claude and OpenAI.",
    "technologies": [
      "Claude 3.7",
      "OpenAI GPT-4o",
      "Claude Code",
      "MCP Client",
      "Prompt Engineering",
      "Python"
    ],
    "durationWeeks": "6-8 Weeks",
    "learningStages": [
      {
        "stage": "GenAI Fundamentals",
        "details": "How LLMs work, token economics, context windows, and modern AI ecosystem."
      },
      {
        "stage": "Prompt Engineering",
        "details": "Few-shot prompting, chain-of-thought, system prompts, and custom skill building."
      },
      {
        "stage": "Claude Code 101",
        "details": "Terminal-based agentic software engineering and code generation workflows."
      },
      {
        "stage": "MCP & Agent Tools",
        "details": "Connect Claude and OpenAI to external tools, APIs, and business data using MCP."
      }
    ],
    "skillsAcquired": [
      "Claude & OpenAI Prompting",
      "Claude Code Automation",
      "MCP Integration",
      "Agent Workflows"
    ]
  },
  {
    "id": "sap-analytics-cloud",
    "title": "SAP Analytics Cloud: Reporting and Planning",
    "level": "Enterprise",
    "category": "Enterprise ERP & Cloud",
    "description": "Master both sides of SAP Analytics Cloud (SAC): reporting, dashboards, augmented AI insights, and collaborative enterprise planning.",
    "technologies": [
      "SAP Analytics Cloud",
      "SAC Stories",
      "Data Modeling",
      "Planning Models",
      "Smart Predict",
      "SAC Scripting"
    ],
    "durationWeeks": "8-10 Weeks",
    "learningStages": [
      {
        "stage": "Foundations & Models",
        "details": "SAC architecture, live & import connections, and multi-source data modeling."
      },
      {
        "stage": "Stories & Dashboards",
        "details": "Design high-impact executive dashboards with responsive layouts and charts."
      },
      {
        "stage": "Augmented Analytics",
        "details": "Leverage Smart Insights, Search to Insight, and automated forecast predictions."
      },
      {
        "stage": "Enterprise Planning",
        "details": "Budgeting, predictive forecasting cycles, data actions, and allocations."
      }
    ],
    "skillsAcquired": [
      "SAC Reporting & Stories",
      "Enterprise Planning & Budgeting",
      "Data Actions & Allocations",
      "Smart Predict"
    ]
  },
  {
    "id": "sap-datasphere-bdc",
    "title": "SAP Business Data Cloud & Datasphere",
    "level": "Enterprise",
    "category": "Enterprise ERP & Cloud",
    "description": "SAP data and AI platform from the ground up: SAP Datasphere modeling, Business Data Cloud data products, and SAC integration.",
    "technologies": [
      "SAP Datasphere",
      "Business Data Cloud (BDC)",
      "Data Builder",
      "Analytic Models",
      "BW Bridge",
      "Joule"
    ],
    "durationWeeks": "8-10 Weeks",
    "learningStages": [
      {
        "stage": "Datasphere Core",
        "details": "Spaces, connections to SAP & non-SAP sources, replication, and data federation."
      },
      {
        "stage": "Data Modeling",
        "details": "Graphical and SQL data modeling, associations, hierarchies, and analytic models."
      },
      {
        "stage": "Data Products & BW",
        "details": "Publish reusable data products and execute BW modernization with BW Bridge."
      },
      {
        "stage": "AI Integration",
        "details": "Extend enterprise data products with SAP Databricks and conversational Joule."
      }
    ],
    "skillsAcquired": [
      "SAP Datasphere Architecture",
      "Analytic Modeling",
      "Data Products & Federation",
      "SAP BDC & AI"
    ]
  },
  {
    "id": "sap-joule-business-ai",
    "title": "SAP Joule Studio & Business AI",
    "level": "Enterprise",
    "category": "Enterprise ERP & Cloud",
    "description": "Master SAP Business AI: build custom skills and agents in Joule Studio, connect via MCP and workflows, and build AI on SAP BTP.",
    "technologies": [
      "SAP Joule",
      "Joule Studio",
      "SAP BTP",
      "Generative AI Hub",
      "SAP AI Core",
      "MCP",
      "Workflows"
    ],
    "durationWeeks": "8-10 Weeks",
    "learningStages": [
      {
        "stage": "Business AI Strategy",
        "details": "Joule overview, embedded AI across SAP S/4HANA & SuccessFactors, AI ethics."
      },
      {
        "stage": "Joule Studio",
        "details": "Build custom skills, triggers, parameters, and multi-step conversational agents."
      },
      {
        "stage": "Agent Connectivity",
        "details": "Orchestrate agents across SAP & non-SAP using MCP, agent-to-agent (A2A), and APIs."
      },
      {
        "stage": "Pro-Code on BTP",
        "details": "Build custom AI apps with Generative AI Hub, prompt management, and AI Core."
      }
    ],
    "skillsAcquired": [
      "Joule Studio Development",
      "SAP Business AI",
      "Agent-to-Agent (A2A)",
      "SAP BTP Generative AI Hub"
    ]
  },
  {
    "id": "sap-s4hana-embedded-analytics",
    "title": "S/4HANA Embedded Analytics with CDS Views",
    "level": "Enterprise",
    "category": "Enterprise ERP & Cloud",
    "description": "Real-time reporting inside SAP S/4HANA using ABAP Core Data Services (CDS), Virtual Data Model (VDM), and custom Fiori analytical apps.",
    "technologies": [
      "SAP S/4HANA",
      "ABAP CDS",
      "Virtual Data Model (VDM)",
      "SAP Fiori",
      "Analytical Queries",
      "SAC Live"
    ],
    "durationWeeks": "8-10 Weeks",
    "learningStages": [
      {
        "stage": "Embedded Analytics & VDM",
        "details": "Real-time transactional reporting, VDM view layers (Basic, Composite, Consumption)."
      },
      {
        "stage": "ABAP CDS Modeling",
        "details": "Write CDS view entities with joins, associations, calculations, and access controls."
      },
      {
        "stage": "Analytical Queries",
        "details": "Model star schemas, dimensions, cubes, and analytical queries with annotations."
      },
      {
        "stage": "Fiori & Key User Apps",
        "details": "Custom Analytical Queries app, KPI Designer, Smart Business tiles, and SAC link."
      }
    ],
    "skillsAcquired": [
      "ABAP CDS View Entities",
      "VDM & Analytical Queries",
      "Fiori KPI & Reporting Apps",
      "S/4HANA Real-time Analytics"
    ]
  },
  {
    "id": "snowflake-modelling-ai",
    "title": "Snowflake Data Modelling and AI",
    "level": "Advanced",
    "category": "Data & AI Engineering",
    "description": "From Snowflake foundations and dimensional/Data Vault modeling to Snowflake AI: Cortex functions, search, Analyst, and agents.",
    "technologies": [
      "Snowflake",
      "SQL",
      "Data Vault 2.0",
      "Cortex AI",
      "Cortex Search",
      "Cortex Analyst",
      "MCP"
    ],
    "durationWeeks": "8-10 Weeks",
    "learningStages": [
      {
        "stage": "Foundations & Loading",
        "details": "Snowflake architecture, virtual warehouses, Snowpipe, and streaming data loads."
      },
      {
        "stage": "Data Modeling",
        "details": "Dimensional star schemas, Data Vault 2.0 modeling, Dynamic Tables, and Semantic Layer."
      },
      {
        "stage": "Cortex AI & Search",
        "details": "AI functions in SQL, document search with Cortex Search, and vector embeddings."
      },
      {
        "stage": "Talk-to-Your-Data Agents",
        "details": "Build Cortex Analyst natural-language SQL queries and autonomous Cortex agents."
      }
    ],
    "skillsAcquired": [
      "Snowflake Data Modeling",
      "Data Vault 2.0 & Dynamic Tables",
      "Cortex AI & Cortex Search",
      "Cortex Agents & MCP"
    ]
  }
];
