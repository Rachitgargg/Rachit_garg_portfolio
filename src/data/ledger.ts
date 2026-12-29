export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  highlight: string;
};

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  focus: string;
};

export type Honor = {
  title: string;
  event: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Joint Technical Secretary",
    org: "MIT Student Council",
    period: "2025 – Present",
    highlight:
      "Leading technical initiatives, developer events, and student-run engineering projects at Manipal Institute of Technology.",
  },
  {
    role: "Technical Team / Builder",
    org: "TechTatva — Cognitia Category",
    period: "2026",
    highlight:
      "Built THE LAST DATASET, a multi-zone interactive 3D investigation and CTF platform used by 200+ participants.",
  },
];

export const education: EducationEntry[] = [
  {
    degree: "B.Tech in Mathematics & Computing",
    institution: "Manipal Institute of Technology (MIT), Manipal",
    period: "2025 – 2029",
    focus:
      "LLMs, Agentic AI, RAG pipelines, vector search, and full-stack software engineering.",
  },
];

export const honors: Honor[] = [
  {
    title: "3rd Place / 500+ Participants",
    event: "TDA GenAI Bootcamp",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "AI & Agents",
    items: [
      "LangGraph",
      "LangChain",
      "RAG Pipelines",
      "ChromaDB",
      "Gemini API & Embeddings",
      "Groq (Llama 3.3 70B)",
    ],
  },
  {
    category: "Frontend & 3D",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Zustand",
    ],
  },
  {
    category: "Backend & Tools",
    items: ["FastAPI", "Python", "Streamlit", "Git", "Vercel", "Render"],
  },
];
