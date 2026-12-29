export type About = {
  name: string;
  photo: string;
  caption: string;
  bio: string[];
  quickFacts: string[];
};

export const about: About = {
  name: "Rachit Garg",
  photo: "/about-photo.jpg",
  caption: "Rachit Garg · Bangalore",
  bio: [
    "I'm Rachit Garg, a Mathematics and Computing undergraduate at Manipal Institute of Technology, passionate about building intelligent systems and exploring emerging technologies.",
    "My interests revolve around Artificial Intelligence, Machine Learning, Generative AI, and Full-Stack Development, particularly LLMs, RAG, and Agentic AI. I enjoy turning ideas into practical applications, from AI-powered platforms to interactive 3D experiences.",
    "Beyond coding, I'm the Joint Technical Secretary at MIT Manipal Student Council and have contributed to TechTatva's technical development. I'm always looking to learn, experiment, and build things that make a difference.",
  ],
  quickFacts: [
    "MIT Manipal '29",
    "Joint Technical Secretary (2026–27)",
    "Bangalore, India",
    "AI / RAG / Full-Stack",
  ],
};
