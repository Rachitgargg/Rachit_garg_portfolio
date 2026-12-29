"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectDrawerProps = {
  project: Project | null;
  onClose: () => void;
};

const TRANSITION_MS = 300;

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  // Keep the last project mounted while the drawer slides out.
  const [rendered, setRendered] = useState<Project | null>(project);
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (project) {
      setRendered(project);
      // Two frames so the enter transition runs from the closed position.
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setOpen(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    setOpen(false);
    const timer = window.setTimeout(() => setRendered(null), TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [project]);

  // Lock body scroll while the drawer is mounted.
  useEffect(() => {
    if (!rendered) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [rendered]);

  // Close on Escape.
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  // Move focus into the drawer when it opens.
  useEffect(() => {
    if (project) closeButtonRef.current?.focus();
  }, [project]);

  if (!rendered) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-drawer-title"
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-xl flex-col border-l border-hairline bg-canvas shadow-2xl shadow-black/60 transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4 md:px-8">
          <span className="font-mono text-xs tracking-widest text-muted">
            {rendered.index} / {rendered.year}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close (Esc)"
            className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Close
            <kbd className="hidden rounded-[3px] border border-hairline px-1 py-px text-[10px] text-muted sm:inline">
              Esc
            </kbd>
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-8 md:py-10">
          <p className="font-mono text-xs tracking-widest text-accent">
            {rendered.category.toUpperCase()}
          </p>

          <h2
            id="project-drawer-title"
            className="mt-3 text-2xl font-medium tracking-tight text-ink md:text-3xl"
          >
            {rendered.title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted md:text-[15px]">
            {rendered.summary}
          </p>

          {/* Impact metric callout */}
          <div className="mt-8 flex items-stretch gap-3 rounded-sm border border-hairline bg-surface px-4 py-3.5">
            <span
              className="w-0.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-widest text-muted">
                IMPACT
              </p>
              <p className="mt-1 font-mono text-xs text-ink md:text-[13px]">
                {rendered.metric}
              </p>
            </div>
          </div>

          {/* Full tech stack */}
          <div className="mt-8">
            <h3 className="font-mono text-[11px] tracking-widest text-muted">
              TECH STACK
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {rendered.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-hairline bg-canvas px-2 py-1 font-mono text-[11px] text-ink/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture highlights */}
          <div className="mt-8">
            <h3 className="font-mono text-[11px] tracking-widest text-muted">
              ARCHITECTURE &amp; ENGINEERING HIGHLIGHTS
            </h3>
            <ul className="mt-4 space-y-4">
              {rendered.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-sm leading-relaxed text-ink/85"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-6">
            <a
              href={rendered.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-4 py-2.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {rendered.links.live && (
              <a
                href={rendered.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-accent bg-accent/10 px-4 py-2.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-canvas"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
