"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { ArrowUpRight, ChevronDown, Phone, X } from "lucide-react";
import { projects } from "@/data/projects";
import {
  achievements,
  certifications,
  education,
  experience,
  leadership,
  skills,
} from "@/data/ledger";
import { about } from "@/data/about";
import AboutPhoto from "@/components/AboutPhoto";
import CopyEmailButton from "@/components/CopyEmailButton";

export type SectionKey =
  | "projects"
  | "experience"
  | "leadership"
  | "about"
  | "contact";

const SECTION_META: Record<
  SectionKey,
  { file: string; title: string; accent: string }
> = {
  projects: {
    file: "01 / PROJECTS, SKILLS & STACK",
    title: "Projects & Stack",
    accent: "#7DA6FF",
  },
  experience: {
    file: "02 / EXPERIENCE",
    title: "Experience",
    accent: "#6E9B84",
  },
  leadership: {
    file: "03 / LEADERSHIP, CERTS & HONORS",
    title: "Leadership, Certs & Honors",
    accent: "#D4A359",
  },
  about: {
    file: "04 / ABOUT",
    title: "About",
    accent: "#D98A6E",
  },
  contact: {
    file: "05 / CONTACT",
    title: "Contact",
    accent: "#D6BE96",
  },
};

const HAIRLINE = "rgba(243,239,233,0.14)";
const GITHUB_URL = "https://github.com/Rachitgargg";
const LINKEDIN_URL = "https://linkedin.com/in/rachit-garg-073186413";
const PHONE = "+91 7022959880";
const PHONE_HREF = "tel:+917022959880";
const LOCATION = "Bangalore, Karnataka, India";

/* Staggered reveal variants for modal content. */
const listContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const listItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-[10px] tracking-[0.22em] text-[#9A968E]">
      {children}
    </h3>
  );
}

/* ---------- 01 Projects & Stack ---------- */

function ProjectsBody() {
  const [open, setOpen] = useState<string | null>(projects[0]?.slug ?? null);

  return (
    <div className="space-y-10">
      <div>
        <SubHeading>SELECTED WORK</SubHeading>
        <motion.div
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-4 divide-y border-y"
          style={{ borderColor: HAIRLINE }}
        >
          {projects.map((project) => {
            const isOpen = open === project.slug;
            return (
              <motion.article
                key={project.slug}
                variants={listItem}
                className="border-[rgba(243,239,233,0.14)]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : project.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 py-4 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#7DA6FF]"
                >
                  <span className="font-mono text-xs text-[#9A968E]">
                    {project.index}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl tracking-tight text-[#F3EFE9] md:text-2xl">
                      {project.title}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] leading-relaxed tracking-wide text-[#9A968E]">
                      {project.category} · {project.year} · {project.metric}
                    </span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-[10px] tracking-wide text-[#7DA6FF] sm:inline">
                    {isOpen ? "Close" : "Inspect"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#9A968E] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-6 md:pl-9">
                    <p className="text-sm leading-relaxed text-[#B5B0A6]">
                      {project.summary}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2.5 rounded-md border border-[#2563EB]/40 bg-[#2563EB]/10 px-3 py-2">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#7DA6FF]">
                        IMPACT
                      </span>
                      <span className="font-mono text-[11px] text-[#F3EFE9]">
                        {project.metric}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/5 px-2.5 py-1 font-mono text-[10px] text-[#F3EFE9]/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-5 font-mono text-[10px] tracking-[0.22em] text-[#9A968E]">
                      ARCHITECTURE &amp; ENGINEERING HIGHLIGHTS
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2.5 text-sm leading-relaxed text-[#B5B0A6]"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/5 px-3.5 py-1.5 font-mono text-[11px] text-[#F3EFE9] transition-colors hover:border-[#7DA6FF]/60 hover:text-[#7DA6FF]"
                      >
                        View on GitHub
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB] bg-[#2563EB]/15 px-3.5 py-1.5 font-mono text-[11px] text-[#7DA6FF] transition-colors hover:bg-[#2563EB] hover:text-[#F3EFE9]"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <div>
        <SubHeading>SKILLS &amp; STACK</SubHeading>
        <motion.div
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-4 space-y-5"
        >
          {skills.map((group) => (
            <motion.div
              key={group.category}
              variants={listItem}
              className="grid gap-2.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
            >
              <p className="font-mono text-[11px] text-[#9A968E] sm:pt-1.5">
                {group.category}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/5 px-3 py-1.5 font-mono text-[11px] text-[#F3EFE9]/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- 02 Experience ---------- */

function ExperienceBody() {
  return (
    <div className="space-y-8">
      {experience.map((entry) => (
        <article
          key={`${entry.role}-${entry.org}`}
          className="rounded-xl border border-[rgba(243,239,233,0.14)] bg-[#1E3129]/70 p-5 md:p-6"
        >
          <p className="font-mono text-[11px] tracking-wide text-[#C8923B]">
            {entry.period}
          </p>
          <h3 className="mt-2 font-serif text-2xl tracking-tight text-[#F3EFE9] md:text-3xl">
            {entry.role}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#6E9B84]">{entry.org}</p>

          <motion.ul
            variants={listContainer}
            initial="hidden"
            animate="show"
            className="mt-5 space-y-3"
          >
            {entry.highlights.map((highlight) => (
              <motion.li
                key={highlight}
                variants={listItem}
                className="flex gap-3 text-sm leading-relaxed text-[#B5B0A6]"
              >
                <span
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6E9B84]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </motion.li>
            ))}
          </motion.ul>
        </article>
      ))}
    </div>
  );
}

/* ---------- 03 Leadership, Certs & Honors ---------- */

function LeadershipBody() {
  return (
    <div className="space-y-10">
      <div>
        <SubHeading>POSITIONS OF RESPONSIBILITY</SubHeading>
        <motion.ul
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-4 space-y-6"
        >
          {leadership.map((entry) => (
            <motion.li
              key={`${entry.role}-${entry.org}`}
              variants={listItem}
              className="border-l border-[rgba(212,163,89,0.4)] pl-4"
            >
              <p className="font-mono text-[10px] tracking-wider text-[#D4A359]">
                {entry.period}
              </p>
              <p className="mt-1 text-[15px] font-medium tracking-tight text-[#F3EFE9]">
                {entry.role}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#9A968E]">
                {entry.org}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B5B0A6]">
                {entry.highlight}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <div>
        <SubHeading>ACHIEVEMENTS &amp; HONORS</SubHeading>
        <motion.ul
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-4 space-y-4"
        >
          {achievements.map((achievement) => (
            <motion.li
              key={achievement.title}
              variants={listItem}
              className="flex items-start gap-3 rounded-lg border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/[0.03] p-4"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A359]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[15px] font-medium tracking-tight text-[#F3EFE9]">
                  {achievement.title}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#D4A359]">
                  {achievement.event}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B5B0A6]">
                  {achievement.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <div>
        <SubHeading>CERTIFICATIONS</SubHeading>
        <motion.ul
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-4 divide-y border-y"
          style={{ borderColor: HAIRLINE }}
        >
          {certifications.map((cert) => (
            <motion.li
              key={cert.title}
              variants={listItem}
              className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium tracking-tight text-[#F3EFE9]">
                  {cert.title}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#9A968E]">
                  {cert.issuer}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-[#D4A359]">
                {cert.date}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}

/* ---------- 04 About ---------- */

function AboutBody() {
  return (
    <div className="space-y-9">
      <motion.div
        variants={listContainer}
        initial="hidden"
        animate="show"
        className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:items-start"
      >
        <motion.figure
          variants={listItem}
          className="mx-auto w-full max-w-[230px] -rotate-2 bg-[#F3EFE9] p-2.5 pb-9 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] md:mx-0"
        >
          <AboutPhoto
            className="aspect-[4/5] w-full"
            sizes="(max-width: 768px) 230px, 230px"
          />
          <figcaption className="mt-2 px-1 font-serif text-sm italic text-[#1C1B18]/80">
            {about.caption}
          </figcaption>
        </motion.figure>

        <div className="space-y-4">
          {about.bio.map((paragraph) => (
            <motion.p
              key={paragraph}
              variants={listItem}
              className="text-sm leading-relaxed text-[#B5B0A6]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </motion.div>

      <div>
        <SubHeading>QUICK FACTS</SubHeading>
        <motion.ul
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {about.quickFacts.map((fact) => (
            <motion.li
              key={fact}
              variants={listItem}
              className="rounded-full border border-[rgba(185,93,67,0.5)] bg-[#B85D43]/15 px-3 py-1.5 font-mono text-[11px] text-[#F3EFE9]"
            >
              {fact}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <div>
        <SubHeading>EDUCATION</SubHeading>
        <motion.ul
          variants={listContainer}
          initial="hidden"
          animate="show"
          className="mt-4 space-y-7"
        >
          {education.map((entry) => (
            <motion.li key={entry.degree} variants={listItem}>
              <p className="font-mono text-[10px] tracking-wider text-[#D98A6E]">
                {entry.period}
              </p>
              <p className="mt-1 text-[15px] font-medium tracking-tight text-[#F3EFE9]">
                {entry.degree}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#9A968E]">
                {entry.institution}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B5B0A6]">
                {entry.focus}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}

/* ---------- 05 Contact ---------- */

function ContactBody() {
  return (
    <div className="space-y-6">
      <p className="max-w-md text-sm leading-relaxed text-[#B5B0A6]">
        Open to internships, collaborations, and conversations about AI systems,
        RAG pipelines, and full-stack work.
      </p>

      <div className="space-y-3">
        <CopyEmailButton
          className="group flex w-full items-center justify-between gap-4 rounded-xl border border-[rgba(214,190,150,0.4)] bg-[#3A3022]/70 px-4 py-3.5 font-mono text-sm text-[#F3EFE9] hover:border-[#D6BE96]/70 sm:text-base"
        />
        <a
          href={PHONE_HREF}
          className="flex w-full items-center justify-between gap-4 rounded-xl border border-[rgba(214,190,150,0.4)] bg-[#3A3022]/70 px-4 py-3.5 font-mono text-sm text-[#F3EFE9] transition-colors hover:border-[#D6BE96]/70 sm:text-base"
        >
          <span>{PHONE}</span>
          <Phone className="h-4 w-4 text-[#D6BE96]" aria-hidden="true" />
        </a>
        <p className="font-mono text-xs text-[#9A968E]">{LOCATION}</p>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-[rgba(243,239,233,0.14)] pt-5">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/5 px-4 py-2 font-mono text-xs text-[#F3EFE9] transition-colors hover:border-[#D6BE96]/60 hover:text-[#D6BE96]"
        >
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/5 px-4 py-2 font-mono text-xs text-[#F3EFE9] transition-colors hover:border-[#D6BE96]/60 hover:text-[#D6BE96]"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function SectionBody({ section }: { section: SectionKey }) {
  switch (section) {
    case "projects":
      return <ProjectsBody />;
    case "experience":
      return <ExperienceBody />;
    case "leadership":
      return <LeadershipBody />;
    case "about":
      return <AboutBody />;
    case "contact":
      return <ContactBody />;
  }
}

/* ---------- Sheet shell ---------- */

function Sheet({
  section,
  onClose,
}: {
  section: SectionKey;
  onClose: () => void;
}) {
  const meta = SECTION_META[section];
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragControls = useDragControls();

  useEffect(() => {
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        drag="y"
        dragListener={false}
        dragControls={dragControls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.35 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 90 || info.velocity.y > 600) onClose();
        }}
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[rgba(243,239,233,0.14)] bg-[#1B1A18] text-[#F3EFE9] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] md:max-h-[86vh] md:rounded-[14px]"
      >
        {/* Mobile grab handle (drag to dismiss) */}
        <div
          onPointerDown={(event) => dragControls.start(event)}
          className="flex cursor-grab touch-none justify-center pb-1 pt-3 active:cursor-grabbing md:hidden"
        >
          <span
            className="h-1 w-10 rounded-full bg-[#F3EFE9]/25"
            aria-hidden="true"
          />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(243,239,233,0.14)] px-6 pb-4 pt-3 md:px-8 md:pb-5 md:pt-6">
          <div className="min-w-0">
            <p
              className="font-mono text-[10px] tracking-[0.22em]"
              style={{ color: meta.accent }}
            >
              {meta.file}
            </p>
            <h2
              id="sheet-title"
              className="mt-1.5 font-serif text-3xl tracking-tight text-[#F3EFE9] md:text-4xl"
            >
              {meta.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(243,239,233,0.14)] bg-[#F3EFE9]/5 text-[#9A968E] transition-colors hover:text-[#F3EFE9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA6FF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 md:px-8 md:py-8">
          <SectionBody section={section} />
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Public modal ---------- */

type SectionModalProps = {
  section: SectionKey | null;
  onClose: () => void;
};

export default function SectionModal({ section, onClose }: SectionModalProps) {
  // Keep the last section rendered while the sheet animates out.
  const [rendered, setRendered] = useState<SectionKey | null>(section);

  useEffect(() => {
    if (section) setRendered(section);
  }, [section]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (!section) setRendered(null);
      }}
    >
      {section && rendered && (
        <Sheet key={rendered} section={rendered} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}
