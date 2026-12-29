"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  FileText,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import { projects } from "@/data/projects";
import { experience } from "@/data/ledger";
import { about } from "@/data/about";
import SectionModal, { type SectionKey } from "@/components/SectionModal";
import CopyEmailButton from "@/components/CopyEmailButton";
import AboutPhoto from "@/components/AboutPhoto";

const GITHUB_URL = "https://github.com/Rachitgargg";
const LINKEDIN_URL = "https://linkedin.com/in/rachit-garg-073186413";
const RESUME_URL = "/resume.pdf";

const QUICK_LINKS: { key: SectionKey; label: string }[] = [
  { key: "projects", label: "01 Projects & Stack" },
  { key: "experience", label: "02 Experience" },
  { key: "leadership", label: "03 Leadership & Certs" },
  { key: "about", label: "04 About" },
  { key: "contact", label: "05 Contact" },
];

type CardKey = Exclude<SectionKey, "contact"> | "resume";

const CARD_THEME: Record<
  CardKey,
  { label: string; title: string; accent: string; bg: string }
> = {
  projects: {
    label: "01",
    title: "PROJECTS, SKILLS & STACK",
    accent: "#2563EB",
    bg: "#1B2335",
  },
  experience: {
    label: "02",
    title: "EXPERIENCE",
    accent: "#6E9B84",
    bg: "#1E3129",
  },
  leadership: {
    label: "03",
    title: "LEADERSHIP, CERTS & HONORS",
    accent: "#A34A28",
    bg: "#2E241C",
  },
  about: {
    label: "04",
    title: "ABOUT",
    accent: "#B85D43",
    bg: "#202630",
  },
  resume: {
    label: "05",
    title: "RESUME",
    accent: "#D6BE96",
    bg: "#3A3022",
  },
};

const CARD_SKILLS = [
  "LangGraph",
  "ChromaDB",
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "Three.js",
  "Linux",
];

const SKILL_PILL_BG = [
  "#2B3A5C",
  "#2C4A3D",
  "#4A3A22",
  "#4A2E22",
  "#333B4A",
];

const SPRING = { type: "spring", stiffness: 220, damping: 22 } as const;

/* ---------- Card pieces ---------- */

function CardHeader({ card }: { card: CardKey }) {
  const theme = CARD_THEME[card];
  return (
    <p className="flex items-center gap-2 pr-8 font-mono text-[10px] leading-relaxed tracking-[0.16em]">
      <span style={{ color: theme.accent === "#A34A28" ? "#D08A6A" : theme.accent }}>
        {theme.label}
      </span>
      <span className="text-[#F3EFE9]">{theme.title}</span>
    </p>
  );
}

function Cue({ color }: { color: string }) {
  return (
    <p
      className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] tracking-wide"
      style={{ color }}
    >
      Click to explore
      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
    </p>
  );
}

function CardBody({ card }: { card: CardKey }) {
  if (card === "projects") {
    return (
      <>
        <CardHeader card="projects" />
        {/* Metallic paperclip */}
        <span
          aria-hidden="true"
          className="absolute -top-2 right-6 h-7 w-3 rotate-[18deg] rounded-full border-2 border-[#C9D0DC]/70"
        />
        <div className="mt-3 rounded-[6px] bg-[#EAE4D8] px-3 py-1.5 text-[#1C1B18] shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)]">
          {projects.map((project) => (
            <div
              key={project.slug}
              className="flex items-baseline gap-2 border-b border-[#1C1B18]/10 py-1.5 last:border-b-0"
            >
              <span className="font-mono text-[9px] text-[#1C1B18]/50">
                {project.index}
              </span>
              <span className="text-[12px] font-medium leading-tight">
                {project.title}
                {project.index === "02" && (
                  <span className="font-normal text-[#1C1B18]/65">
                    {" "}
                    (222 participants)
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {CARD_SKILLS.map((skill, index) => (
            <li
              key={skill}
              className="rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#F3EFE9]/90"
              style={{ backgroundColor: SKILL_PILL_BG[index % SKILL_PILL_BG.length] }}
            >
              {skill}
            </li>
          ))}
        </ul>

        <Cue color="#7DA6FF" />
      </>
    );
  }

  if (card === "experience") {
    const entry = experience[0];
    return (
      <>
        <CardHeader card="experience" />
        {/* Amber postmark stamp */}
        <span
          aria-hidden="true"
          className="absolute -top-3 right-4 flex h-14 w-14 -rotate-12 items-center justify-center rounded-full border border-dashed border-[#C8923B]/80 text-center font-mono text-[7px] uppercase leading-[1.3] tracking-wider text-[#C8923B]"
        >
          Accel
          <br />
          Labs
        </span>
        <div className="mt-3 pr-12">
          <p className="text-[15px] font-medium leading-snug tracking-tight text-[#F3EFE9]">
            {entry.org} — {entry.role}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#F3EFE9]/70">
            Linux Administration · Ubuntu &amp; RHEL 9.8
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#F3EFE9]/70">
            SSH remote servers, networking &amp; systems
          </p>
          <p className="mt-3 font-mono text-[11px] text-[#C8923B]">
            {entry.period}
          </p>
        </div>
        <Cue color="#6E9B84" />
      </>
    );
  }

  if (card === "leadership") {
    const lines = [
      "Joint Technical Secretary (MIT Student Council · 2026–27)",
      "Managing Committee (The Data Alchemists & Finova)",
      "Technical Executive (E-Cell MIT)",
      "TechTatva OC (222 participants)",
      "3rd Place / 500+ — TDA GenAI Bootcamp",
      "NITK Hackathon Representative",
      "Certifications: DeepLearning.AI, Coursera, TDA",
    ];
    return (
      <>
        <CardHeader card="leadership" />
        <Award
          aria-hidden="true"
          className="absolute right-4 top-3.5 h-4 w-4 text-[#D4A359]"
        />
        <ul className="mt-3 space-y-1.5">
          {lines.map((line) => (
            <li
              key={line}
              className="flex gap-2 font-mono text-[10px] leading-relaxed text-[#F3EFE9]/80"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D4A359]" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <Cue color="#D08A6A" />
      </>
    );
  }

  if (card === "about") {
    return (
      <>
        {/* Terracotta masking tape */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-[1px] bg-[#B85D43]/90 shadow-sm"
        />
        <CardHeader card="about" />
        <div className="mt-3 flex items-start gap-4">
          <div className="w-[96px] shrink-0 -rotate-2 bg-[#F3EFE9] p-1.5 pb-4 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.8)]">
            <AboutPhoto className="aspect-square w-full" sizes="96px" />
          </div>
          <p className="line-clamp-5 text-xs leading-relaxed text-[#F3EFE9]/75">
            {about.bio[0]}
          </p>
        </div>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#B85D43]/70 bg-[#B85D43]/15 px-3 py-1 font-mono text-[10px] text-[#F3EFE9]">
          Read full story
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </p>
      </>
    );
  }

  // Resume folder card
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute -top-3 left-6 h-3 w-24 rounded-t-md border border-b-0 border-[rgba(243,239,233,0.14)] bg-[#3A3022]"
      />
      <div className="flex items-center justify-between gap-3">
        <CardHeader card="resume" />
        <FileText
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#D6BE96]"
        />
      </div>
      <p className="mt-3 text-[14px] font-medium leading-snug tracking-tight text-[#F3EFE9]">
        Download CV / Full Resume PDF
        <ArrowUpRight
          className="ml-1 inline h-3.5 w-3.5 text-[#D6BE96]"
          aria-hidden="true"
        />
      </p>
      <p className="mt-2 font-mono text-[10px] tracking-wide text-[#9A968E]">
        Opens in a new tab ↗
      </p>
    </>
  );
}

/* ---------- Desktop card definitions ---------- */

type DeskCard = {
  card: CardKey;
  section?: SectionKey;
  className: string;
  rotate: number;
  delay: number;
};

const DESK_CARDS: DeskCard[] = [
  {
    card: "projects",
    section: "projects",
    className: "left-[2.5%] top-[6%] w-[300px] xl:w-[330px]",
    rotate: -2,
    delay: 0.05,
  },
  {
    card: "experience",
    section: "experience",
    className: "right-[2.5%] top-[4%] w-[290px] xl:w-[315px]",
    rotate: 2,
    delay: 0.12,
  },
  {
    card: "leadership",
    section: "leadership",
    className: "bottom-[3%] left-[5%] w-[330px] xl:w-[360px]",
    rotate: 1.5,
    delay: 0.19,
  },
  {
    card: "about",
    section: "about",
    className: "bottom-[21%] right-[4%] w-[265px] xl:w-[285px]",
    rotate: -1.5,
    delay: 0.26,
  },
  {
    card: "resume",
    className: "bottom-[2%] right-[4%] w-[225px] xl:w-[240px]",
    rotate: 2,
    delay: 0.33,
  },
];

const cardBase =
  "group absolute cursor-pointer rounded-[10px] border border-[rgba(243,239,233,0.14)] p-5 text-left shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] outline-none focus-visible:ring-2 focus-visible:ring-[#7DA6FF]";

function Sticker({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.08, zIndex: 60 }}
      whileHover={{ scale: 1.04 }}
      className={`absolute z-30 cursor-grab touch-none select-none shadow-[0_10px_20px_-8px_rgba(0,0,0,0.7)] active:cursor-grabbing ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Desk playground ---------- */

export default function DeskPlayground() {
  const [active, setActive] = useState<SectionKey | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#141519] text-[#F3EFE9] md:h-screen md:overflow-hidden">
      {/* Texture layers */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
      />
      <div
        aria-hidden="true"
        className="edge-vignette pointer-events-none fixed inset-0 z-0"
      />

      {/* Top hairline bar (desktop) */}
      <header className="relative z-20 hidden items-center justify-between border-b border-[rgba(243,239,233,0.14)] px-8 py-3.5 font-mono text-[11px] tracking-wider text-[#9A968E] md:flex">
        <div className="flex items-center gap-2.5">
          <Star
            className="h-3 w-3 text-[#F3EFE9]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>RACHIT GARG // MIT MANIPAL</span>
        </div>
        <div className="flex items-center gap-4">
          <span>PORTFOLIO INDEX · 2026–27</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-2.5 py-1 text-[10px] tracking-wider text-[#F3EFE9]">
            <span
              className="h-1 w-1 rounded-full bg-[#F3EFE9]"
              aria-hidden="true"
            />
            ACTIVE
          </span>
          <button
            type="button"
            onClick={() => setResetKey((key) => key + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(243,239,233,0.14)] px-2.5 py-1 text-[10px] tracking-wider text-[#9A968E] transition-colors hover:border-[rgba(243,239,233,0.3)] hover:text-[#F3EFE9]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset Desk
          </button>
        </div>
      </header>

      {/* ---------- Desktop desk ---------- */}
      <div
        ref={stageRef}
        className="relative z-10 mx-auto hidden h-full min-h-0 w-full max-w-[1400px] flex-1 md:block"
      >
        {/* Center focal point */}
        <div className="pointer-events-none absolute left-1/2 top-[46%] z-10 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 px-6 text-center">
          <p className="mb-4 font-mono text-[10px] tracking-[0.32em] text-[#9A968E]">
            PORTFOLIO INDEX — 2026–27
          </p>
          <h1 className="font-serif text-5xl leading-none tracking-tight text-[#F3EFE9] lg:text-7xl">
            Rachit Garg
          </h1>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-[#9A968E]">
            <Sparkles
              className="h-3 w-3 text-[#D4A359]/80"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Mathematics &amp; Computing</span>
            <span className="text-[#F3EFE9]/30">/</span>
            <span>AI Systems</span>
            <span className="text-[#F3EFE9]/30">/</span>
            <span>Full-Stack</span>
            <span className="font-serif text-sm italic text-[#D4A359]/80">
              ∑
            </span>
          </p>
        </div>

        {/* Cards */}
        {DESK_CARDS.map(({ card, section, className, rotate, delay }) => {
          const theme = CARD_THEME[card];
          const motionProps = {
            initial: { opacity: 0, y: 30, rotate },
            animate: { opacity: 1, y: 0, rotate },
            whileHover: { rotate: 0, scale: 1.03, y: -6, zIndex: 40 },
            transition: { ...SPRING, delay },
          };

          if (card === "resume") {
            return (
              <motion.a
                key={card}
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download CV / Full Resume PDF"
                {...motionProps}
                style={{ backgroundColor: theme.bg }}
                className={`${cardBase} ${className}`}
              >
                <CardBody card="resume" />
              </motion.a>
            );
          }

          return (
            <motion.button
              key={card}
              type="button"
              onClick={() => section && setActive(section)}
              aria-haspopup="dialog"
              aria-label={`Open ${CARD_THEME[card].title}`}
              {...motionProps}
              style={{ backgroundColor: theme.bg }}
              className={`${cardBase} ${className}`}
            >
              <CardBody card={card} />
            </motion.button>
          );
        })}

        {/* Draggable micro-stickers */}
        <Sticker
          key={`jts-${resetKey}`}
          className="left-[29%] top-[16%] -rotate-6 rounded-md bg-[#C8923B] px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider text-[#1B1408]"
        >
          2026–27 JTS
        </Sticker>

        <Sticker
          key={`mit-${resetKey}`}
          className="right-[30%] top-[30%] rotate-[5deg] rounded-md bg-[#D4A359] px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider text-[#221A0A]"
        >
          MIT MANIPAL
        </Sticker>

        <Sticker
          key={`notes-${resetKey}`}
          className="graph-paper left-[37%] bottom-[5%] w-[148px] rotate-[3deg] p-2.5 text-[#1C1B18]"
        >
          <p className="font-mono text-[9px] uppercase tracking-wider text-[#1C1B18]/55">
            scratch · notes
          </p>
          <p className="mt-1 font-serif text-sm leading-snug">
            build · learn · ship
          </p>
          <span
            aria-hidden="true"
            className="mt-1.5 block h-px w-2/3 -rotate-1 bg-[#A34A28]/60"
          />
        </Sticker>
      </div>

      {/* ---------- Mobile vertical stack ---------- */}
      <div className="relative z-10 flex flex-1 flex-col gap-5 px-4 pb-28 pt-8 md:hidden">
        <div className="px-1">
          <p className="font-mono text-[10px] tracking-[0.24em] text-[#9A968E]">
            RACHIT GARG // MIT MANIPAL
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-none tracking-tight text-[#F3EFE9]">
            Rachit Garg
          </h1>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#9A968E]">
            Mathematics &amp; Computing / AI Systems / Full-Stack
          </p>
        </div>

        {DESK_CARDS.map(({ card, section }, index) => {
          const theme = CARD_THEME[card];
          const tilt = index % 2 === 0 ? -1 : 1;
          const motionProps = {
            initial: { opacity: 0, y: 18, rotate: tilt },
            animate: { opacity: 1, y: 0, rotate: tilt },
            whileTap: { rotate: 0, scale: 0.99 },
            transition: { ...SPRING, delay: 0.05 * index },
          };
          const mobileClass =
            "relative block w-full rounded-2xl border border-[rgba(243,239,233,0.14)] p-5 text-left shadow-[0_16px_34px_-18px_rgba(0,0,0,0.85)] outline-none focus-visible:ring-2 focus-visible:ring-[#7DA6FF]";

          if (card === "resume") {
            return (
              <motion.a
                key={card}
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download CV / Full Resume PDF"
                {...motionProps}
                style={{ backgroundColor: theme.bg }}
                className={`${mobileClass} rounded-tl-none`}
              >
                <CardBody card="resume" />
              </motion.a>
            );
          }

          return (
            <motion.button
              key={card}
              type="button"
              onClick={() => section && setActive(section)}
              aria-haspopup="dialog"
              aria-label={`Open ${CARD_THEME[card].title}`}
              {...motionProps}
              style={{ backgroundColor: theme.bg }}
              className={mobileClass}
            >
              <CardBody card={card} />
            </motion.button>
          );
        })}
      </div>

      {/* Bottom hairline bar (desktop) */}
      <footer className="relative z-20 hidden items-center justify-between gap-6 border-t border-[rgba(243,239,233,0.14)] px-8 py-3.5 font-mono text-[11px] text-[#9A968E] md:flex">
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {QUICK_LINKS.map((link, index) => (
            <span key={link.key} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span className="text-[#F3EFE9]/25" aria-hidden="true">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => setActive(link.key)}
                className="transition-colors hover:text-[#F3EFE9]"
              >
                {link.label}
              </button>
            </span>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <span>Bangalore, India</span>
          <span className="text-[#F3EFE9]/25" aria-hidden="true">
            ·
          </span>
          <CopyEmailButton className="hover:text-[#F3EFE9]" />
          <span className="text-[#F3EFE9]/25" aria-hidden="true">
            ·
          </span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#F3EFE9]"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <span className="text-[#F3EFE9]/25" aria-hidden="true">
            ·
          </span>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#F3EFE9]"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </footer>

      {/* Sticky bottom bar (mobile) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[rgba(243,239,233,0.14)] bg-[#141519]/95 px-3 py-3.5 font-mono text-[11px] text-[#C9C4BC] backdrop-blur md:hidden">
        <a
          href="mailto:gargrachit691@gmail.com"
          className="px-3 py-1 transition-colors active:text-[#F3EFE9]"
        >
          Email
        </a>
        <span className="text-[#F3EFE9]/20" aria-hidden="true">
          ·
        </span>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 transition-colors active:text-[#F3EFE9]"
        >
          GitHub ↗
        </a>
        <span className="text-[#F3EFE9]/20" aria-hidden="true">
          ·
        </span>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 transition-colors active:text-[#F3EFE9]"
        >
          LinkedIn ↗
        </a>
        <span className="text-[#F3EFE9]/20" aria-hidden="true">
          ·
        </span>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 transition-colors active:text-[#F3EFE9]"
        >
          Resume
        </a>
      </nav>

      <SectionModal section={active} onClose={() => setActive(null)} />
    </div>
  );
}
