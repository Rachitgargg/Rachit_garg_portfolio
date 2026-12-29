import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-14 md:py-20">
      <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted">
        <span
          className="status-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          aria-hidden="true"
        />
        <span>
          Bangalore, IN · Joint Technical Secretary, MIT Student Council · 3rd /
          500+ TDA GenAI Bootcamp
        </span>
      </p>

      <h1 className="mt-6 max-w-4xl text-balance text-3xl font-medium leading-[1.15] tracking-tight text-ink md:mt-8 md:text-5xl">
        Rachit Garg — B.Tech Mathematics &amp; Computing student building AI
        systems, RAG pipelines, and full-stack web experiences.
      </h1>

      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:mt-6 md:text-base">
        Currently studying at Manipal Institute of Technology (2025–2029).
        Focused on LLMs, Agentic AI, vector search, and clean software
        engineering.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs md:mt-10 md:text-[13px]">
        <a
          href="#work"
          className="group inline-flex items-center gap-1.5 text-accent transition-colors hover:text-ink"
        >
          View Selected Work
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Rachitgargg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/rachit-garg-073186413"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
