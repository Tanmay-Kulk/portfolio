export interface Stat {
  label: string;
  sublabel: string;
  description: string;
}

export interface FocusArea {
  title: string;
  body: string;
}

export interface Trait {
  label: string;
  description: string;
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
      "Real-world GTM and analytics experience across two high-growth startups.",
  },
  {
    label: "Data → Revenue",
    sublabel: "Pipeline · Outbound · Analytics",
    description:
      "Translating complex datasets into outreach strategies that actually convert.",
  },
  {
    label: "5+ Projects",
    sublabel: "Python · SQL · dbt · LLMs · RAG",
    description:
      "End-to-end builds — from AI document pipelines to cloud data warehouses.",
  },
];

/* ── About ── */
export const BIO =
  "I'm a Business Analytics grad from Northeastern who lives at the intersection of data and GTM strategy, turning messy datasets and complex user behaviors into revenue-generating decisions. My edge is a \"listen before I speak\" operating style: I absorb the problem fully first, then bring data-backed metrics to build strategies that actually move pipeline.";

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: "Data & AI",
    body: "Python, SQL, dbt, RAG pipelines, LLMs — from raw ingestion to insight.",
  },
  {
    title: "GTM & Outbound",
    body: "Salesforce, HubSpot, ICP targeting, outreach sequencing, funnel analytics.",
  },
  {
    title: "The Bridge",
    body: "I translate technical findings into strategy — so the data actually closes deals.",
  },
];

export const TRAITS: Trait[] = [
  {
    label: "Full-Stack Operator",
    description: "SQL → CRM",
  },
  {
    label: "Rare Generalist",
    description: "3 Domains",
  },
  {
    label: "Listen First",
    description: "Operating Principle",
  },
];

/* ── Experience ── */
export const EXPERIENCES: Experience[] = [
  {
    role: "AI/ML Engineer",
    company: "Outamation",
    via: "via Extern",
    period: "Jan 2026 — Mar 2026",
    description:
      "Built modular, AI-powered pipelines to process 200+ page mortgage blob files combining OCR (Tesseract, PaddleOCR), PDF parsing (PyMuPDF), and RAG techniques for intelligent data extraction, classification, and search. Developed a document retrieval system using LlamaIndex optimized for multi-document mortgage blobs, with chunk tuning, metadata filtering, and evaluation of open-source LLMs like Mistral and Phi-2.",
    tags: ["Python", "OCR", "RAG", "LlamaIndex", "PyMuPDF", "Mistral", "Phi-2"],
  },
  {
    role: "AI Research Analyst",
    company: "Zero to 1",
    period: "Sep 2025 — Nov 2025",
    description:
      "Conducted AI research and analysis, contributing to early-stage product and go-to-market strategy. Applied data-driven frameworks to identify market opportunities and evaluate emerging AI technologies.",
    tags: ["AI Research", "GTM Strategy", "Market Analysis", "Product Strategy"],
  },
  {
    role: "Data Analyst",
    company: "Relevel by Unacademy",
    period: "Jul 2023 — Jun 2024",
    description:
      "Translated complex datasets and user behavior patterns into actionable insights for the sales and operations teams. Built dashboards, ran SQL queries, and supported pipeline generation strategies across Regional Markets across India.",
    tags: ["SQL", "Tableau", "Dashboards", "Pipeline Analytics", "User Behavior"],
  },
];

/* ── Education ── */
export const EDUCATION: Education[] = [
  {
    degree: "Master of Science",
    field: "Business Analytics",
    institution: "D'Amore-McKim School of Business, Northeastern University",
    period: "Sep 2024 — Dec 2025",
  },
  {
    degree: "Bachelor of Management Studies",
    field: "Finance",
    institution: "SIES (Nerul) College of Arts, Science and Commerce",
    period: "Jun 2020 — May 2023",
  },
];

/* ── Projects ── */
export const GITHUB_URL =
  process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/tannykulkarni";

export const PROJECTS: Project[] = [
  {
    id: "craveclock",
    number: "01",
    title: "CraveClock",
    subtext:
      "Full-stack AI app — Gemini-powered meal recs + live ambient clock, shipped end-to-end.",
    description:
      "A mood- and time-aware meal companion with a live ambient analog clock and glassmorphism UI. Uses Gemini AI to recommend what to cook based on your mood and time of day, and Google Places to surface nearby grocery stores or restaurants.",
    tags: ["Next.js", "Gemini AI", "Google Places", "TypeScript", "Glassmorphism"],
    githubUrl: "https://github.com/tannykulkarni/craveclock",
  },
  {
    id: "mortgageiq",
    number: "02",
    title: "MortgageIQ",
    subtext:
      "Local RAG pipeline with citation-backed answers — zero hallucination, zero API cost.",
    description:
      "A local RAG chatbot that tames dense multi-document mortgage PDFs. It segments documents, preserves tabular structure, routes queries to the right document type, and answers with citation-backed responses — because one misread table costs thousands.",
    tags: ["RAG", "LlamaIndex", "Python", "PDF Parsing", "Local LLM"],
    githubUrl: "https://github.com/tannykulkarni/mortgageiq",
  },
  {
    id: "cloud-dw-pipeline",
    number: "03",
    title: "Cloud Data Warehouse Pipeline",
    subtext:
      "Production-grade analytics stack — 100% infrastructure-as-code, reproducible in minutes.",
    description:
      "An end-to-end batch ETL pipeline built on modern cloud infrastructure. Ingests and transforms raw data through dbt models, loads into Snowflake as the data warehouse, and provisions the entire stack with Terraform — giving teams a reproducible, production-grade analytics foundation.",
    tags: ["dbt", "Snowflake", "Terraform", "ETL", "Infrastructure-as-Code"],
    githubUrl: "https://github.com/tannykulkarni/cloud-dw-pipeline",
  },
];

/* ── Skills ── */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Analytics & Data",
    subtitle: "Turning raw data into revenue signals",
    items: [
      "Python (Analysis & Scripting)",
      "SQL (Querying & Modeling)",
      "dbt (Data Transformation)",
      "Snowflake (Cloud Data Warehouse)",
      "Tableau / Power BI (Dashboards & Viz)",
      "Google Analytics (Web & Product Analytics)",
    ],
  },
  {
    title: "Sales & GTM Tools",
    subtitle: "Full-stack prospecting to pipeline",
    items: [
      "Salesforce (CRM)",
      "HubSpot (CRM & Marketing)",
      "LinkedIn Sales Nav (Prospecting)",
      "Apollo.io (Lead Generation)",
      "Gong (Conversation Intel)",
      "Outreach (Sequencing)",
    ],
  },
  {
    title: "AI & Productivity",
    subtitle: "Automating the repetitive, amplifying the strategic",
    items: [
      "LLMs & RAG (AI / Automation)",
      "Notion (Ops & Documentation)",
      "Excel / G-Sheets (Analysis & Reporting)",
      "ZoomInfo (Data Enrichment)",
    ],
  },
];

export const SKILLS_FOOTER_NOTE =
  "Also experienced with Alteryx, Slack, Git, Terraform, dbt Cloud, and Jupyter.";

/* ── Connect (Book a Call) ── */
export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/kulkarni-tanm-northeastern";

/* ── Contact ── */
export const CONTACT_EMAIL = "kulkarni.tanm@northeastern.edu";
export const CONTACT_LOCATION = "United States";
