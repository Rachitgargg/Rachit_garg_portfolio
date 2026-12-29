export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  highlights: string[];
};

export type LeadershipEntry = {
  role: string;
  org: string;
  period: string;
  highlight: string;
};

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  focus: string;
};

export type Achievement = {
  title: string;
  event: string;
  detail: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Technical Intern",
    org: "Acceleron Labs",
    // NOTE: Double-check this year. The resume PDF printed "Dec 2026 Jan 2026".
    period: "Dec 2025 – Jan 2026",
    highlights: [
      "Administered Ubuntu and RHEL 9.8 environments across local virtual machines and remote Linux server infrastructure.",
      "Practiced core Linux administration: user/group management, file permissions, process monitoring, systemd service management, and package management via CLI.",
      "Configured Linux networking (network interfaces, connectivity diagnostics, remote access, troubleshooting).",
      "Handled SSH-based remote administration and inspected CPU, memory, disks, partitions, filesystems, mount points, and hardware devices.",
    ],
  },
];

export const leadership: LeadershipEntry[] = [
  {
    role: "Joint Technical Secretary",
    org: "Student Council MIT, Manipal",
    period: "2026 – 2027",
    highlight:
      "Selected for the 2026–27 Student Council as Joint Technical Secretary of MIT Manipal.",
  },
  {
    role: "Managing Committee Member",
    org: "The Data Alchemists, MIT Manipal",
    period: "2026",
    highlight:
      "Managing Committee member for The Data Alchemists technical club at MIT Manipal.",
  },
  {
    role: "Managing Committee Member",
    org: "Finova, MIT Manipal",
    period: "2026",
    highlight: "Managing Committee member for Finova, MIT Manipal.",
  },
  {
    role: "Technical Executive",
    org: "E-Cell, MIT Manipal",
    period: "2026",
    highlight:
      "Technical Executive driving web, product, and engineering initiatives for E-Cell, MIT Manipal.",
  },
  {
    role: "Organising Committee Member",
    org: "TechTatva (Cognitia Category), MIT Manipal",
    period: "2026",
    highlight:
      "Full-stack development and event execution for an interactive, browser-based ML & cybersecurity-themed investigation and CTF game for 222 participants—spanning audio/signal forensics, steganography, cryptography, evidence analysis, and zone progression.",
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Manipal Institute of Technology (MIT), Manipal",
    degree: "B.Tech in Mathematics and Computing",
    period: "2025 – 2029",
    focus:
      "AI, ML, Generative AI, LLMs, Agentic AI, RAG, Full-Stack Development, Deep Learning, Applied Mathematics.",
  },
  {
    institution: "Delhi Public School Bangalore East",
    degree: "Class XII (Senior Secondary)",
    period: "Completed",
    focus: "Percentage: 90%",
  },
];

export const achievements: Achievement[] = [
  {
    title: "3rd Place / 500+ Participants",
    event: "TDA GenAI Bootcamp",
    detail: "Generative AI and Agentic AI Bootcamp",
  },
  {
    title: "MIT Manipal Representative",
    event: "NITK Hackathon",
    detail:
      "Represented MIT Manipal at the National Institute of Technology Karnataka's hackathon",
  },
];

export const certifications: Certification[] = [
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI",
    date: "Jun 2026",
  },
  {
    title: "Improving Deep Neural Networks",
    issuer: "DeepLearning.AI",
    date: "Jul 2026",
  },
  {
    title: "Google AI Fundamentals",
    issuer: "Coursera",
    date: "Jun 2026",
  },
  {
    title: "GenAI & Agentic AI",
    issuer: "TDA",
    date: "Jul 2026",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C"],
  },
  {
    category: "Web & Databases",
    items: [
      "Next.js",
      "React",
      "FastAPI",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Streamlit",
      "MongoDB",
      "MySQL",
      "Redis",
      "Supabase",
    ],
  },
  {
    category: "AI / ML & 3D",
    items: [
      "LangGraph",
      "LangChain",
      "RAG Pipelines",
      "ChromaDB",
      "Gemini API & Embeddings",
      "Groq (Llama 3.3 70B)",
      "Prompt Engineering",
      "Neural Networks",
      "Deep Learning",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Zustand",
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "VS Code",
      "Antigravity IDE",
      "Linux (Ubuntu, RHEL 9.8)",
      "SSH",
    ],
  },
  {
    category: "Core Concepts",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Vector Databases",
      "Artificial Intelligence",
      "Machine Learning",
      "Networking",
      "System Administration",
    ],
  },
];
