export interface Stat {
  label: string;
  sublabel: string;
  description: string;
}

export interface FocusArea {
  title: string;
  body: string;
}

export interface Experience {
  role: string;
  company: string;
  via?: string;
  period: string;
  description: string;
  tags: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  period: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtext: string;
  description: string;
  tags: string[];
  githubUrl?: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

/* ── Navigation ── */
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Connect", href: "#connect" },
  { label: "Contact", href: "#contact" },
];

/* ── Hero stats ── */
export const STATS: Stat[] = [
  {
    label: "2 Internships",
    sublabel: "Zero to 1.Ai · EXtern",
    description:
      "Analytics and AI engineering experience across two high-growth startups.",
  },
  {
    label: "Data → Strategy",
    sublabel: "Analytics · AI · Systems",
    description:
      "Building the systems that produce insight, then translating what they find into decisions.",
  },
  {
    label: "6 Projects",
    sublabel: "Python · SQL · dbt · LLMs · RAG",
    description:
      "End-to-end builds, from AI document pipelines to cloud data warehouses.",
  },
];

/* ── About ── */
export const BIO =
  "I'm a Business Analytics grad from Northeastern with a background in Finance and a bias toward building things that actually work. I don't just analyze data, I construct the systems that produce it, from SQL pipelines and dbt models to RAG pipelines and LLM prototypes. My approach is simple: understand the problem fully before touching the data. Then build something that answers it cleanly, and explain it to whoever needs to act on it.";

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: "Finance → Data → AI",
    body: "Started in Finance, moved into analytics, now building at the edge of data and AI. I understand numbers from both ends of the stack.",
  },
  {
    title: "End-to-End Builder",
    body: "I don't stop at the insight. I build the pipeline, run the analysis, and ship the tool, then explain what it means to someone who needs to act on it.",
  },
  {
    title: "Bias Toward Building.",
    body: "Two roles, one externship, five shipped projects. I learn by building things that actually work, not by theorizing about them.",
  },
];

/* ── Experience ── */
export const EXPERIENCES: Experience[] = [
  {
    role: "AI/ML Engineer",
    company: "Outamation",
    via: "via Extern",
    period: "Jan 2026 – Mar 2026",
    description:
      "Built modular, AI-powered pipelines to process 200+ page mortgage blob files combining OCR (Tesseract, PaddleOCR), PDF parsing (PyMuPDF), and RAG techniques for intelligent data extraction, classification, and search. Developed a document retrieval system using LlamaIndex optimized for multi-document mortgage blobs, with chunk tuning, metadata filtering, and evaluation of open-source LLMs like Mistral and Phi-2.",
    tags: ["Python", "OCR", "RAG", "LlamaIndex", "PyMuPDF", "Mistral", "Phi-2"],
  },
  {
    role: "AI Research Analyst",
    company: "Zero to 1",
    period: "Sep 2025 – Nov 2025",
    description:
      "Conducted AI research and analysis, contributing to early-stage product and go-to-market strategy. Applied data-driven frameworks to identify market opportunities and evaluate emerging AI technologies.",
    tags: ["AI Research", "Market Analysis", "Product Strategy", "Data Frameworks"],
  },
  {
    role: "Data Analyst",
    company: "Relevel by Unacademy",
    period: "Jul 2023 – Jun 2024",
    description:
      "Translated complex datasets and user behavior patterns into actionable insights for the sales and operations teams. Built dashboards, ran SQL queries, and supported pipeline generation strategies across regional markets across India.",
    tags: ["SQL", "Tableau", "Dashboards", "Pipeline Analytics", "User Behavior"],
  },
];

/* ── Education ── */
export const EDUCATION: Education[] = [
  {
    degree: "Master of Science",
    field: "Business Analytics",
    institution: "D'Amore-McKim School of Business, Northeastern University",
    period: "Sep 2024 – Dec 2025",
  },
  {
    degree: "Bachelor of Management Studies",
    field: "Finance",
    institution: "SIES (Nerul) College of Arts, Science and Commerce",
    period: "Jun 2020 – May 2023",
  },
];

/* ── Projects (all 6 GitHub repos) ── */
export const GITHUB_URL = "https://github.com/Tanmay-Kulk";

export const PROJECTS: Project[] = [
  {
    id: "craveclock",
    number: "01",
    title: "CraveClock",
    subtext: "Full-stack AI app, Gemini-powered meal recs + live ambient clock, shipped end-to-end.",
    description:
      "A mood- and time-aware meal companion with a live ambient analog clock and glassmorphism UI. Uses Gemini AI to recommend what to cook based on your mood and time of day, and Google Places to surface nearby grocery stores or restaurants. Built with Next.js (frontend) and Flask (backend).",
    tags: ["Next.js", "TypeScript", "Flask", "Gemini AI", "Google Places API"],
    githubUrl: "https://github.com/Tanmay-Kulk/CraveClock",
  },
  {
    id: "mortgageiq",
    number: "02",
    title: "MortgageIQ",
    subtext: "Local RAG pipeline with citation-backed answers, zero hallucination, zero API cost.",
    description:
      "A local RAG chatbot that tames dense multi-document mortgage PDFs. Segments documents, preserves tabular structure, routes queries to the right document type, and answers with citation-backed responses, because one misread table costs thousands. Built with Phi-3, FAISS, and Gradio.",
    tags: ["Python", "RAG", "FAISS", "Phi-3", "Gradio", "Jupyter"],
    githubUrl: "https://github.com/Tanmay-Kulk/MortgageIQ-RAG-Powered-Mortgage-Document-Chatbot",
  },
  {
    id: "cloud-dw-pipeline",
    number: "03",
    title: "Cloud Data Warehouse Pipeline",
    subtext: "Production-grade analytics stack, 100% infrastructure-as-code, reproducible in minutes.",
    description:
      "An end-to-end batch ETL pipeline built on modern cloud infrastructure. Ingests and transforms raw data through dbt models, loads into Snowflake as the data warehouse, and provisions the entire stack with Terraform, giving teams a reproducible, production-grade analytics foundation.",
    tags: ["Python", "dbt", "Snowflake", "Terraform", "ETL"],
    githubUrl: "https://github.com/Tanmay-Kulk/Cloud-Data-Warehouse-Pipeline",
  },
  {
    id: "recon",
    number: "04",
    title: "Recon",
    subtext: "End-to-end sales tax onboarding diagnostic, Python + dbt + DuckDB.",
    description:
      "A sales tax onboarding diagnostic tool that runs Python + dbt (DuckDB) pipelines to surface data quality issues and state nexus exposure. Outputs a dashboard that gives teams a clear picture of compliance risk before it becomes a problem.",
    tags: ["Python", "dbt", "DuckDB", "Data Quality", "Dashboard"],
    githubUrl: "https://github.com/Tanmay-Kulk/Recon",
  },
  {
    id: "sql-query-generator",
    number: "05",
    title: "SQL Query Generator",
    subtext: "Natural language → SQL, ask business questions, get production-ready queries.",
    description:
      "A Python app that takes plain-English business questions and returns accurate SQL queries using the OpenAI API. Bridges the gap between business stakeholders and the data layer, no SQL knowledge required on the asking side.",
    tags: ["Python", "OpenAI API", "NLP", "SQL", "LLM"],
    githubUrl: "https://github.com/Tanmay-Kulk/SQL-Query-Generator",
  },
  {
    id: "mbta-analysis",
    number: "06",
    title: "MBTA Gated Entry Analysis",
    subtext: "Ridership pattern analysis on MBTA open datasets, SQL + Power BI.",
    description:
      "Analyses gated entry data from MBTA's open-source datasets to uncover ridership patterns and surface actionable insights. Built with SQL for querying and transformation, and Power BI for visualization, the project that started the analytics journey.",
    tags: ["SQL", "Power BI", "Data Analysis", "Open Data", "Transit"],
    githubUrl: "https://github.com/Tanmay-Kulk/MBTA_Gated_Entry_Analysis",
  },
];

/* ── Skills (7 reclassified categories) ── */
export const SKILLS_HEADING = "One Toolkit. Every Layer of the Problem.";
export const SKILLS_SUBHEADING =
  "From building data pipelines to shipping AI tools, these are what I've actually used across real projects and roles.";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    subtitle: "Languages I write in daily",
    items: ["Python", "SQL", "JavaScript", "TypeScript"],
  },
  {
    title: "Data Engineering",
    subtitle: "Building the pipes that move and shape data",
    items: ["dbt", "Snowflake", "DuckDB", "Terraform", "Alteryx", "ETL Pipelines", "dbt Cloud"],
  },
  {
    title: "Analytics & BI",
    subtitle: "Turning data into something people can act on",
    items: [
      "Tableau",
      "Power BI",
      "Google Analytics",
      "Excel / G-Sheets",
      "Jupyter Notebooks",
    ],
  },
  {
    title: "AI & ML",
    subtitle: "LLMs, retrieval, and applied AI",
    items: [
      "RAG Pipelines",
      "FAISS",
      "LlamaIndex",
      "OpenAI API / ChatGPT",
      "Claude (Anthropic)",
      "Gemini",
      "Grok",
      "Mistral",
      "Llama 3",
      "Phi-2 / Phi-3",
      "DeepSeek",
    ],
  },
  {
    title: "Frameworks & Infra",
    subtitle: "What I build on top of and deploy with",
    items: ["Next.js", "Flask", "Gradio", "Streamlit", "Git", "Vercel", "Railway", "PyMuPDF", "Tesseract OCR", "PaddleOCR"],
  },
  {
    title: "AI Dev Tools",
    subtitle: "Platforms I build and prototype with",
    items: ["Cursor", "Replit", "Lovable", "Base44", "Bolt"],
  },
  {
    title: "CRM & Sales Tools",
    subtitle: "The commercial stack",
    items: [
      "Salesforce",
      "HubSpot",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Gong",
      "Outreach",
      "ZoomInfo",
    ],
  },
  {
    title: "Productivity",
    subtitle: "How I stay organized, communicate, and get things done",
    items: [
      "Notion",
      "Slack",
      "Google Workspace",
      "Microsoft Office",
      "Zoom",
      "Loom",
      "Linear",
      "Trello",
      "Asana",
      "Confluence",
      "Jira",
      "Miro",
    ],
  },
];

/* ── Connect ── */
export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/kulkarni-tanm-northeastern";

/* ── Contact ── */
export const CONTACT_EMAIL = "kulkarni.tanm@northeastern.edu";
export const CONTACT_LOCATION = "United States";
