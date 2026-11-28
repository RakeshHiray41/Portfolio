export const PROJECTS = [

  {
  id: "escrowhub",
  title: "EscrowHub",
  subtitle: "Freelancer Escrow Platform",
  year: "2026",
  stackList: [
    "React.js",
    "Spring Boot",
    "Microservices",
    "PostgreSQL",
    "MongoDB"
  ],
  repo: "https://github.com/RakeshHiray41/freelancer-escrow",
  bullets: [
    "Built a freelance escrow platform using 8 Spring Boot microservices and an API Gateway, holding client payments per milestone until approval.",
    "Developed 50+ secure REST APIs with JWT access/refresh tokens and role-based access control for Client, Freelancer, and Admin.",
    "Implemented a milestone state machine, an idempotent wallet ledger with optimistic locking, and admin dispute resolution (release, refund, split).",
    "Added real-time chat using WebSocket and MongoDB, email notifications, and Gemini API for milestone plans and dispute summaries."
  ],
},

   {
    id: "talentbridge",
    title: "TalentBridge",
    subtitle: "Applicant Tracking System",
    year: "2026",
    stackList: ["React.js", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "Tailwind CSS"],
    repo: "https://github.com/RakeshHiray41/ATS_Backend",
    bullets: [
      "A full-stack ATS covering candidates, recruiters, companies, job postings and interviews.",
      "Separate permission sets for candidate, recruiter and admin accounts, each with its own screens.",
      "Job posting, applications, resume upload, company profiles and interview scheduling in one system.",
      "REST APIs built in FastAPI, with Supabase handling authentication and file storage.",
    ],
  },

  {
    id: "jobbridge",
    title: "JobBridge",
    subtitle: "Placement Portal",
    year: "2025",
    stackList: ["React", "Spring Boot", "PostgreSQL", "JWT", "Gemini API"],
    repo: "https://github.com/RakeshHiray41/placement-portal-frontend",
    bullets: [
      "A placement portal for tracking student records, company visits and selection updates.",
      "Secured REST APIs in Spring Boot and PostgreSQL, with JWT-based authentication throughout.",
      "Used the Gemini API to draft outreach messages to companies automatically.",
    ],
  },

  {
    id: "ai-career-copilot",
    title: "AI Career Copilot",
    subtitle: "AI-powered career assistant",
    year: "2026",
    stackList: ["Python", "FastAPI", "LLM API", "React"],
    repo: "https://github.com/RakeshHiray41/AI_Career_Copilot",
    bullets: [
      "An AI-assisted career tool that reviews resumes and suggests targeted improvements.",
      "Matches a user's skills and experience against job descriptions using AI-driven analysis.",
      "Helps with interview preparation through AI-generated practice questions and feedback.",
    ],
  },
  {
    id: "chat-bot",
    title: "Chat Bot",
    subtitle: "Conversational AI assistant",
    year: "2026",
    stackList: ["Python", "NLP", "REST API"],
    repo: "https://github.com/RakeshHiray41/chat_bot",
    bullets: [
      "A conversational chatbot that handles natural-language queries and multi-turn conversations.",
      "Built around a REST API backend so the chat logic can plug into different front ends.",
    ],
  }
];
