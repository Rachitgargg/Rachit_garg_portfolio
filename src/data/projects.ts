export type Project = {
  /** Two-digit index shown in the project table, e.g. "01". */
  index: string;
  /** Short identifier, used for file names (e.g. /public/projects/{slug}.webp). */
  slug: string;
  title: string;
  category: string;
  stack: string[];
  metric: string;
  year: string;
  summary: string;
  highlights: string[];
  links: {
    github: string;
    /** Leave empty to hide the Live Demo button. */
    live: string;
  };
  /** Text used on the wireframe preview card until real screenshots exist. */
  previewLabel: string;
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "careerpilot-ai",
    title: "CareerPilot AI",
    category: "AI Career Copilot",
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "Groq",
      "Gemini Embeddings",
      "ChromaDB",
    ],
    metric: "70–85% smaller prompts · <3ms cache",
    year: "2026",
    summary:
      "Full-stack AI career assistant featuring 9+ AI-powered modules including resume analysis, ATS scoring, skills gap analysis, AI career chat, interview prep, resume tailoring, job discovery, learning roadmap generation, and application tracking.",
    highlights: [
      "Architected a single-pass Master Career Analysis pipeline using FastAPI, LangGraph, Groq Llama 3.3 70B, Gemini Embeddings, and ChromaDB—eliminating redundant resume processing and repeated AI inference.",
      "Implemented a RAG pipeline with semantic search, session-based vector storage, intelligent context slicing, and response caching (70–85% prompt reduction, <3ms cached responses).",
    ],
    links: {
      github: "https://github.com/Rachitgargg",
      live: "",
    },
    previewLabel: "Pipeline Architecture / CareerPilot AI",
  },
  {
    index: "02",
    slug: "the-last-dataset",
    title: "THE LAST DATASET",
    category: "Interactive 3D Investigation & CTF",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Zustand",
    ],
    metric: "200+ TechTatva participants",
    year: "2026",
    summary:
      "Multi-zone interactive 3D gaming and CTF platform built for MIT Manipal's annual technical fest (TechTatva, Cognitia category), spanning Blue and Purple Zones with backend integration.",
    highlights: [
      "Developed interactive 3D environments and animated sequences using Three.js, React Three Fiber, and React Three Drei.",
      "Implemented cross-zone state management and responsive frontend gameplay using Next.js, TypeScript, Zustand, and GSAP.",
    ],
    links: {
      github: "https://github.com/Rachitgargg",
      live: "",
    },
    previewLabel: "3D Scene / Multi-Zone CTF",
  },
  {
    index: "03",
    slug: "studysphere-ai",
    title: "StudySphere AI",
    category: "RAG Learning Platform",
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "ChromaDB",
      "Gemini API",
      "Groq",
      "Tailwind CSS",
    ],
    metric: "PDF/DOCX → study suite",
    year: "2026",
    summary:
      "Full-stack AI-powered learning platform using Retrieval-Augmented Generation (RAG) to transform PDFs and DOCX files into interactive study material.",
    highlights: [
      "Implemented semantic search using ChromaDB vector database with Google Gemini Embeddings for context-aware document retrieval.",
      "Built multiple study modes: AI Chat, Summaries, Flashcards, Quizzes, and Visual Learning.",
      "Deployed frontend on Vercel and backend on Render with memory optimization for cloud deployment.",
    ],
    links: {
      github: "https://github.com/Rachitgargg/study-sphere",
      live: "",
    },
    previewLabel: "RAG Document Workspace",
  },
  {
    index: "04",
    slug: "buildmate-ai",
    title: "BuildMate AI",
    category: "Multi-Tool AI Agent",
    stack: ["Python", "Streamlit", "LangChain", "Google Gemini", "Groq"],
    metric: "Multi-step reasoning agent",
    year: "2026",
    summary:
      "AI-powered construction assistant capable of answering technical and domain-specific queries using agentic tool execution.",
    highlights: [
      "Integrated LangChain agents with multiple AI tools for reasoning, information retrieval, and task execution.",
      "Implemented conversational memory and multi-step reasoning inside an interactive Streamlit interface.",
    ],
    links: {
      github: "https://github.com/Rachitgargg/BuildMate_AI",
      live: "",
    },
    previewLabel: "Agentic Tool Flow / Streamlit",
  },
];
