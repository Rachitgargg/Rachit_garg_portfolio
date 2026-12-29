"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import ProjectDrawer from "@/components/ProjectDrawer";

const PREVIEW_WIDTH = 288;
const PREVIEW_HEIGHT = 300;
const PREVIEW_GAP = 24;
const VIEWPORT_MARGIN = 16;

/** Top 3 stack items plus a "+N" counter. */
function stackSummary(stack: Project["stack"]) {
  const visible = stack.slice(0, 3).join(" · ");
  const rest = stack.length - 3;
  return rest > 0 ? `${visible} +${rest}` : visible;
}

export default function ProjectIndex() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  const closeDrawer = useCallback(() => setSelected(null), []);

  const handlePointerMove = (event: React.MouseEvent<HTMLUListElement>) => {
    if (window.innerWidth < 1024) return;

    let x = event.clientX + PREVIEW_GAP;
    if (x + PREVIEW_WIDTH + VIEWPORT_MARGIN > window.innerWidth) {
      x = event.clientX - PREVIEW_WIDTH - PREVIEW_GAP;
    }
    x = Math.max(VIEWPORT_MARGIN, x);

    const y = Math.min(
      Math.max(event.clientY - PREVIEW_HEIGHT / 2, VIEWPORT_MARGIN),
      window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_MARGIN,
    );

    setPointer({ x, y });
  };

  const activeProject = activeIndex !== null ? projects[activeIndex] : null;
  const previewVisible = activeProject !== null && pointer !== null;

  return (
    <section
      id="work"
      className="scroll-mt-16 border-t border-hairline py-14 md:py-20"
    >
      <h2 className="font-mono text-xs tracking-widest text-muted">
        01 / SELECTED WORK
      </h2>

      <ul
        className="mt-8 border-t border-hairline md:mt-10"
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setActiveIndex(null)}
      >
        {projects.map((project, index) => {
          const isActive = activeIndex === index;
          const isDimmed = activeIndex !== null && !isActive;

          return (
            <li
              key={project.slug}
              className={`border-b border-hairline transition-opacity duration-300 ${
                isDimmed ? "opacity-40" : "opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(project)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                aria-haspopup="dialog"
                aria-label={`Open details for ${project.title}`}
                className={`group grid w-full grid-cols-[2rem_minmax(0,1fr)_1.25rem] items-baseline gap-x-4 gap-y-2 py-6 text-left transition-transform duration-300 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent md:grid-cols-[2.5rem_minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,0.9fr)_1.25rem] md:items-center md:gap-x-6 md:gap-y-0 md:py-7 ${
                  isActive ? "md:translate-x-1.5" : ""
                }`}
              >
                {/* Index */}
                <span
                  className={`col-start-1 row-start-1 font-mono text-xs transition-colors ${
                    isActive ? "text-accent" : "text-muted"
                  }`}
                >
                  {project.index}
                </span>

                {/* Title */}
                <span className="col-start-2 row-start-1 text-base font-medium tracking-tight text-ink md:text-lg">
                  {project.title}
                </span>

                {/* Arrow */}
                <ArrowUpRight
                  aria-hidden="true"
                  className={`col-start-3 row-start-1 h-4 w-4 justify-self-end transition-colors md:col-start-5 ${
                    isActive ? "text-accent" : "text-muted"
                  }`}
                />

                {/* Primary stack */}
                <span className="col-start-2 col-span-2 row-start-2 font-mono text-[11px] leading-relaxed text-muted md:col-start-3 md:col-span-1 md:row-start-1 md:text-xs">
                  {stackSummary(project.stack)}
                </span>

                {/* Impact metric */}
                <span className="col-start-2 col-span-2 row-start-3 font-mono text-[11px] leading-relaxed text-muted md:col-start-4 md:col-span-1 md:row-start-1 md:justify-self-end md:text-right md:text-xs">
                  {project.metric}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Floating hover preview (desktop only) */}
      <div
        aria-hidden="true"
        style={pointer ? { left: pointer.x, top: pointer.y } : undefined}
        className={`pointer-events-none fixed z-40 hidden w-72 lg:block ${
          previewVisible
            ? "opacity-100"
            : "invisible opacity-0"
        }`}
      >
        {activeProject && (
          <div
            className={`rounded-md border border-hairline bg-surface p-3 shadow-2xl shadow-black/60 transition-all duration-200 ease-out ${
              previewVisible
                ? "translate-y-0 scale-100"
                : "translate-y-2 scale-[0.98]"
            }`}
          >
            {/* Wireframe mock — no real screenshot needed yet.
                To use real images, see /public/projects/ in Phase 4. */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-hairline bg-canvas">
              {/* Subtle grid lines */}
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #27272A 1px, transparent 1px), linear-gradient(to bottom, #27272A 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Window dots */}
              <div className="absolute left-3 top-3 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-hairline" />
                <span className="h-1.5 w-1.5 rounded-full bg-hairline" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
              </div>

              {/* Index watermark */}
              <span className="absolute right-3 top-2 font-mono text-2xl font-medium leading-none text-hairline">
                {activeProject.index}
              </span>

              {/* Wireframe blocks */}
              <div className="absolute inset-x-4 bottom-4 top-9 flex flex-col justify-end gap-2">
                <div className="h-2 w-2/3 rounded-[2px] border border-hairline bg-surface" />
                <div className="h-2 w-1/2 rounded-[2px] border border-hairline bg-surface" />
                <div className="h-2 w-3/4 rounded-[2px] border border-accent/40 bg-accent/10" />
              </div>

              {/* Preview label */}
              <span className="absolute bottom-2 right-3 max-w-[60%] truncate font-mono text-[9px] tracking-wide text-muted">
                {activeProject.previewLabel}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
              <p className="truncate text-sm font-medium text-ink">
                {activeProject.title}
              </p>
              <span className="shrink-0 font-mono text-[10px] text-muted">
                {activeProject.year}
              </span>
            </div>
            <p className="mt-1 truncate px-0.5 font-mono text-[10px] text-muted">
              {activeProject.metric}
            </p>
            <p className="mt-2 truncate px-0.5 font-mono text-[10px] text-accent">
              Click to open ↗
            </p>
          </div>
        )}
      </div>

      <ProjectDrawer project={selected} onClose={closeDrawer} />
    </section>
  );
}
