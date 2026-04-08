export const ExperienceData = [
  {
    company: "Manifest Movies",
    role: "Full-Stack Engineer (Sole Developer)",
    duration: "Feb 16 – Apr 10, 2026",
    description:
      "Sole developer on an AI-powered personal transformation SaaS platform with 1,100+ pre-existing commits. Built the entire 21-Day Challenge product from database schema to payment flow to graduation system, embedded Stripe Elements checkout, app navigation redesign, reflection chat, MCP RAG knowledge base server, and course enrollment system. 450+ commits across 5 repositories in 37 active days. Directed AI coding tools (Claude Code, Cursor) as implementation layer.",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "Stripe Elements",
      "Drizzle ORM",
      "TailwindCSS",
      "PostHog",
      "Cloudflare R2",
      "ChromaDB",
      "MCP Protocol",
      "Railway",
      "OpenAI Agents SDK",
    ],
  },
  {
    company: "Spring Rev Mm",
    role: "Software Engineering Intern",
    duration: "Summer 2025",
    description:
      "Enrolled in a structured program and independently built a full-stack tour booking application (Natours) from scratch with no guidance and no AI assistance — Node.js, Express, MongoDB, Stripe payments, and Mapbox integration.",
    technologies: ["Node.js", "Express", "MongoDB", "Stripe", "Mapbox", "Pug"],
  },
  {
    company: "Myanmar Students Association, Parul University",
    role: "General Secretary & Media Outreach Manager",
    duration: "2 years",
    description:
      "Led a team of 200+ members. Organized social events on campus, raised funds, choreographed and participated in Myanmar traditional dance performances showcasing Myanmar culture to the university community.",
    technologies: ["Leadership", "Event Management", "Fundraising", "Media Outreach"],
  },
];

export const capabilities = [
  "AI-Native Development (Claude Code + Cursor)",
  "Full-Stack TypeScript & Python",
  "Payment Systems (Stripe Elements, Subscriptions)",
  "RAG / Vector Search (ChromaDB, MCP Protocol)",
  "DevOps & CI/CD (Vercel, Railway, GitHub Actions)",
  "Database Design (PostgreSQL, Drizzle ORM, MongoDB)",
  "Security Hardening & Vulnerability Discovery",
  "AI Agent Architecture (OpenAI Agents SDK)",
];

export const activityFeed = [
  {
    label: "Resigned from Manifest Movies",
    status: "Completed",
    timestamp: "Apr 2026",
  },
  {
    label: "Promoted to Head of Development",
    status: "Completed",
    timestamp: "Mar 2026",
  },
  {
    label: "Built 21-Day Challenge Product",
    status: "Shipped",
    timestamp: "Feb–Mar 2026",
  },
  {
    label: "TaskFlow — Personal Project",
    status: "Live",
    timestamp: "Feb 2026",
  },
  {
    label: "Internship at Spring Rev Mm",
    status: "Completed",
    timestamp: "Summer 2025",
  },
  {
    label: "BTech CSE at Parul University",
    status: "Completed",
    timestamp: "2022–2026",
  },
];

export const ProjectsData = [
  {
    name: "TaskFlow",
    description:
      "Full-stack timesheet and performance analytics app with Google Sheets sync, GitHub/Linear integrations, AI-powered monthly performance reviews (Claude Sonnet 4), and multi-user auth with MongoDB.",
    link: "https://thura-task.up.railway.app/",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Google Sheets API",
      "GitHub API",
      "Linear API",
      "Anthropic Claude API",
      "Groq API",
      "Railway",
      "TailwindCSS",
    ],
    subtitle: "AI-Powered Time Tracking & Performance Manager",
    outcomes: [
      "Multi-user auth with admin/viewer roles",
      "AI-generated monthly performance reviews",
      "Circuit breaker pattern for API resilience",
    ],
    stack: "Next.js · MongoDB · Claude API · Railway",
    isLive: true,
  },
  {
    name: "MCP Knowledge Base Server",
    description:
      "Python MCP + REST API server providing semantic search over an Obsidian knowledge vault. ChromaDB vector store with Voyage AI embeddings, hybrid search, multi-query expansion, reranking, document CRUD, and a React admin dashboard for browsing and searching.",
    link: "",
    technologies: [
      "Python",
      "MCP Protocol",
      "ChromaDB",
      "Voyage AI",
      "ONNX Runtime",
      "FastAPI",
      "Railway",
      "React",
      "Vite",
    ],
    subtitle: "Semantic Search Infrastructure for AI Agents",
    outcomes: [
      "Hybrid search with multi-query expansion",
      "Production-hardened with auth and rate limiting",
      "Incremental ingestion (not full rebuild)",
    ],
    stack: "Python · ChromaDB · MCP · Railway",
    isLive: false,
  },
  {
    name: "Claude Panel",
    description:
      "Published npm package — a local web dashboard and control panel for managing Claude Code CLI instances, CLAUDE.md files, MCP servers, skills, plugins, and configuration bundles from a single UI.",
    link: "https://www.npmjs.com/package/claude-panel",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "JavaScript",
      "npm",
      "TailwindCSS",
    ],
    subtitle: "Dashboard & Control Panel for Claude Code",
    outcomes: [
      "Multi-instance management with SPA routing",
      "Skill catalog with plugin discovery",
      "Published on npm (v2.1.1)",
    ],
    stack: "Python · React · FastAPI · npm",
    isLive: true,
  },
  {
    name: "Neural Budget AI",
    description:
      "Final year research project combining AI/ML with financial tracking to automate expense logging and deliver predictive insights via OCR, regression models, and an AI chatbot.",
    link: "",
    technologies: [
      "Django",
      "REST Framework",
      "Firebase Firestore",
      "PostgreSQL",
      "SQLite",
      "PaddleOCR",
      "Scikit-learn",
      "Google Generative AI",
      "Matplotlib",
      "Seaborn",
      "Firebase Auth",
    ],
    subtitle: "AI-Powered Personal Finance Management System",
    outcomes: [
      "~80% reduction in manual data entry",
      "~15% improved prediction accuracy",
      "Interactive dashboards for spending trends",
    ],
    stack: "Django · Firebase · Scikit-learn · PaddleOCR",
    isLive: false,
  },
  {
    name: "AetherConnect",
    description:
      "Capstone demonstration of microservices architecture for scalable, real-time chat, featuring decoupled services, WebSocket messaging, JWT security, and API gateway for load balancing.",
    link: "https://aether-connect.vercel.app",
    technologies: [
      "NestJS",
      "Next.js 14",
      "React Context",
      "gRPC",
      "WebSockets",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
    ],
    subtitle: "Enterprise Microservices Chat Platform",
    outcomes: [
      "Fault-tolerant and horizontally scalable",
      "Enterprise-grade observability and security",
      "Suitable for production-level deployment",
    ],
    stack: "NestJS · Next.js · PostgreSQL · Kubernetes",
    isLive: true,
  },
  {
    name: "BudgetWise",
    description:
      "Full-stack finance tracker with modular UI for transactions and budgets, MongoDB schema for data isolation, and Genkit AI for personalized saving recommendations.",
    link: "https://budgetwis3.vercel.app",
    technologies: [
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "shadcn/ui",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "NextAuth.js",
      "JWT",
      "bcrypt",
      "Genkit AI",
    ],
    subtitle: "AI-Powered Personal Finance Tracker",
    outcomes: [
      "Responsive SaaS-style interface",
      "AI-driven insights and secure auth",
      "Modern React and TypeScript best practices",
    ],
    stack: "Next.js · Node.js · MongoDB · Genkit AI",
    isLive: true,
  },
  {
    name: "Natours",
    description:
      "Full-stack tour booking app with role-based access, CRUD operations, Stripe payments, Mapbox integration, and secure backend with JWT and rate limiting. Built independently during internship with no AI assistance.",
    link: "",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Pug",
      "ParcelJS",
      "Stripe",
      "Mapbox",
      "Mailtrap",
      "Sendgrid",
      "JWT",
      "Helmet",
    ],
    subtitle: "Full-Featured Tour Booking Platform",
    outcomes: [
      "Secure payment and booking workflow",
      "Interactive mapping and reviews",
      "Production-ready with Heroku deployment",
    ],
    stack: "Node.js · Express · MongoDB · Stripe",
    isLive: false,
  },
];

export const EducationData = [
  {
    institution: "Parul University",
    degree: "Bachelor of Technology in Computer Science & Engineering (BTech CSE)",
    period: "2022 – 2026",
    description:
      "Focused on software engineering, full-stack development, and AI/ML applications. Final year project: Neural Budget AI. NPTEL certifications in Computer Networking, Theory of Computation, and Internet of Things.",
    status: "Completed",
    skills: ["Python", "JavaScript", "Data Structures", "Algorithms", "Databases", "AI/ML"],
  },
];

export const ContactData = {
  email: "thuraheinsyh@gmail.com",
  phone: "",
  linkedin: "",
  github: "https://github.com/codes71",
  twitter: "",
};
