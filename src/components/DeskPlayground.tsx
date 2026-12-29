"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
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

/* Accent color of each card's dashed connector path. */
const CONNECTOR_ACCENT: Record<CardKey, string> = {
  projects: "#3B82F6",
  experience: "#6E9B84",
  leadership: "#C86A4B",
  about: "#94A3B8",
  resume: "#D6BE96",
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

/* Muted micro-dots for skill pills: cobalt, sage, sand. */
const SKILL_DOT = ["#7FA0E8", "#8FB8A0", "#D2B07A"];

const SPRING = { type: "spring", stiffness: 220, damping: 22 } as const;

/* Two-layer cardstock shadow: tight contact + wide ambient. */
const SHADOW_BASE =
  "0 6px 12px rgba(0,0,0,0.45), 0 20px 44px rgba(0,0,0,0.55)";
const SHADOW_HOVER =
  "0 10px 18px rgba(0,0,0,0.5), 0 32px 64px rgba(0,0,0,0.68)";

/* Slightly brightened muted ink for body text on jewel-toned surfaces. */
const BODY_INK = "#B5B0A6";

const ARROW_NUDGE =
  "transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

/* ---------- Live IST clock ---------- */

function IstClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    let timeout = 0;
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });

    const tick = () => {
      setTime(formatter.format(new Date()));
      const now = new Date();
      const msIntoMinute = now.getSeconds() * 1000 + now.getMilliseconds();
      timeout = window.setTimeout(tick, 60000 - msIntoMinute + 50);
    };

    tick();
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 tabular-nums">
      <span>Bangalore, IN ·</span>
      <span className="text-[#F3EFE9]/80">{time ?? "--:--"} IST</span>
    </span>
  );
}

/* ---------- Card pieces ---------- */

function CardHeader({ card }: { card: CardKey }) {
  const theme = CARD_THEME[card];
  return (
    <p className="flex items-center gap-2 pr-8 font-sans text-[10px] font-medium leading-relaxed tracking-[0.14em]">
      <span
        className="font-mono"
        style={{ color: theme.accent === "#A34A28" ? "#D08A6A" : theme.accent }}
      >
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
      <ArrowUpRight className={`h-3 w-3 ${ARROW_NUDGE}`} aria-hidden="true" />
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
            <motion.li
              key={skill}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F3EFE9]/[0.12] bg-[#F3EFE9]/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-[#EAE4D8]"
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: SKILL_DOT[index % SKILL_DOT.length] }}
              />
              {skill}
            </motion.li>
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
          <p
            className="mt-2 text-xs leading-relaxed"
            style={{ color: BODY_INK }}
          >
            Linux Administration · Ubuntu &amp; RHEL 9.8
          </p>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: BODY_INK }}>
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
      "Joint Technical Secretary (MIT Student Council)",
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
              className="flex gap-2 font-sans text-[11px] leading-relaxed text-[#B5B0A6]"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#D4A359]" />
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
          <motion.div
            initial={{ rotate: -2 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-[96px] shrink-0 bg-[#F3EFE9] p-1.5 pb-4 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.8)]"
          >
            <AboutPhoto className="aspect-square w-full" sizes="96px" />
          </motion.div>
          <p className="line-clamp-5 text-xs leading-relaxed text-[#B5B0A6]">
            {about.bio[0]}
          </p>
        </div>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#B85D43]/70 bg-[#B85D43]/15 px-3 py-1 font-mono text-[10px] text-[#F3EFE9]">
          Read full story
          <ArrowUpRight className={`h-3 w-3 ${ARROW_NUDGE}`} aria-hidden="true" />
        </p>
      </>
    );
  }

  // Resume folder card
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute -top-3 left-6 h-3 w-24 rounded-t-md border border-b-0 border-[#F3EFE9]/10 bg-[#3A3022]"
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
          className={`ml-1 inline h-3.5 w-3.5 text-[#D6BE96] ${ARROW_NUDGE}`}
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
    className: "right-[3%] top-[5%] w-[290px] xl:w-[315px]",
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
    className: "bottom-[23%] right-[5%] w-[265px] xl:w-[285px]",
    rotate: -1.5,
    delay: 0.26,
  },
  {
    card: "resume",
    className: "bottom-[2%] right-[5%] w-[225px] xl:w-[240px]",
    rotate: 1,
    delay: 0.33,
  },
];

const cardBase =
  "group absolute cursor-pointer rounded-[10px] border border-[#F3EFE9]/10 p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#7DA6FF]";

type DesktopCardProps = {
  def: DeskCard;
  onOpen: (section: SectionKey) => void;
  onHoverChange: (card: CardKey | null) => void;
  registerRef: (card: CardKey, el: HTMLElement | null) => void;
};

function DesktopCard({
  def,
  onOpen,
  onHoverChange,
  registerRef,
}: DesktopCardProps) {
  const theme = CARD_THEME[def.card];

  // Cursor-following spotlight sheen
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useSpring(0, { stiffness: 170, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, rgba(255,255,255,0.16), transparent 72%)`;

  const handleMove = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spotX.set(((event.clientX - rect.left) / rect.width) * 100);
    spotY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const hoverProps = {
    onHoverStart: () => {
      onHoverChange(def.card);
      spotOpacity.set(1);
    },
    onHoverEnd: () => {
      onHoverChange(null);
      spotOpacity.set(0);
    },
    onFocus: () => onHoverChange(def.card),
    onBlur: () => {
      onHoverChange(null);
      spotOpacity.set(0);
    },
    onMouseMove: handleMove,
  };

  const content = (
    <>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-[10px]"
        style={{ background: spotlight, opacity: spotOpacity }}
      />
      <div className="relative z-10">
        <CardBody card={def.card} />
      </div>
    </>
  );

  if (def.card === "resume") {
    return (
      <motion.a
        ref={(el) => registerRef("resume", el)}
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download CV / Full Resume PDF"
        {...hoverProps}
        initial={{ opacity: 0, y: 30, rotate: def.rotate }}
        animate={{
          opacity: 1,
          y: 0,
          rotate: def.rotate,
          boxShadow: SHADOW_BASE,
        }}
        whileHover={{
          rotate: 0,
          scale: 1.025,
          y: -6,
          zIndex: 40,
          boxShadow: SHADOW_HOVER,
        }}
        whileTap={{ scale: 0.985 }}
        transition={{ ...SPRING, delay: def.delay }}
        style={{ backgroundColor: theme.bg }}
        className={`${cardBase} ${def.className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={(el) => registerRef(def.card, el)}
      type="button"
      onClick={() => def.section && onOpen(def.section)}
      aria-haspopup="dialog"
      aria-label={`Open ${theme.title}`}
      {...hoverProps}
      initial={{ opacity: 0, y: 30, rotate: def.rotate }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: def.rotate,
        boxShadow: SHADOW_BASE,
      }}
      whileHover={{
        rotate: 0,
        scale: 1.025,
        y: -6,
        zIndex: 40,
        boxShadow: SHADOW_HOVER,
      }}
      whileTap={{ scale: 0.985 }}
      transition={{ ...SPRING, delay: def.delay }}
      style={{ backgroundColor: theme.bg }}
      className={`${cardBase} ${def.className}`}
    >
      {content}
    </motion.button>
  );
}

/* ---------- Draggable stickers ---------- */

function Sticker({
  className,
  rotate,
  resetKey,
  children,
}: {
  className: string;
  rotate: number;
  resetKey: number;
  children: ReactNode;
}) {
  // Springs let the sticker snap back to its resting spot with a bounce.
  const x = useSpring(0, { stiffness: 380, damping: 17, mass: 0.6 });
  const y = useSpring(0, { stiffness: 380, damping: 17, mass: 0.6 });
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    x.set(0);
    y.set(0);
  }, [resetKey, x, y]);

  return (
    <motion.div
      drag
      dragMomentum={false}
      style={{ x, y, rotate }}
      whileDrag={{ scale: 1.1, zIndex: 60 }}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={`absolute z-30 cursor-grab touch-none select-none shadow-[0_10px_20px_-8px_rgba(0,0,0,0.7)] active:cursor-grabbing ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Background ephemera ---------- */

type EphemeraMark = {
  kind: "cross" | "sparkle";
  left: string;
  top: string;
  size: number;
  opacity: number;
  color?: string;
};

const EPHEMERA: EphemeraMark[] = [
  { kind: "cross", left: "11%", top: "44%", size: 12, opacity: 0.14 },
  { kind: "sparkle", left: "29%", top: "57%", size: 12, opacity: 0.22, color: "#D4A359" },
  { kind: "cross", left: "44%", top: "11%", size: 11, opacity: 0.12 },
  { kind: "sparkle", left: "57%", top: "85%", size: 10, opacity: 0.18 },
  { kind: "cross", left: "68%", top: "45%", size: 12, opacity: 0.14 },
  { kind: "sparkle", left: "90%", top: "42%", size: 13, opacity: 0.2, color: "#D4A359" },
  { kind: "cross", left: "8%", top: "79%", size: 11, opacity: 0.12 },
  { kind: "sparkle", left: "23%", top: "8%", size: 9, opacity: 0.16 },
  { kind: "cross", left: "94%", top: "12%", size: 12, opacity: 0.13 },
  { kind: "sparkle", left: "62%", top: "15%", size: 11, opacity: 0.2, color: "#D4A359" },
  { kind: "cross", left: "77%", top: "88%", size: 11, opacity: 0.12 },
  { kind: "sparkle", left: "39%", top: "90%", size: 9, opacity: 0.15 },
];

function EphemeraMarkView({ mark }: { mark: EphemeraMark }) {
  if (mark.kind === "cross") {
    return (
      <span
        aria-hidden="true"
        className="absolute block"
        style={{
          left: mark.left,
          top: mark.top,
          width: mark.size,
          height: mark.size,
          opacity: mark.opacity,
        }}
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#F3EFE9]" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#F3EFE9]" />
      </span>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="absolute"
      style={{
        left: mark.left,
        top: mark.top,
        width: mark.size,
        height: mark.size,
        opacity: mark.opacity,
        color: mark.color ?? "#F3EFE9",
      }}
    >
      <path
        d="M8 0.6 L9.4 6.6 L15.4 8 L9.4 9.4 L8 15.4 L6.6 9.4 L0.6 8 L6.6 6.6 Z"
        fill="currentColor"
      />
    </svg>
  );
}

type ConnectorPath = { card: CardKey; d: string };

/* ---------- Desk playground ---------- */

export default function DeskPlayground() {
  const [active, setActive] = useState<SectionKey | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<CardKey | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Partial<Record<CardKey, HTMLElement | null>>>({});
  const [connectors, setConnectors] = useState<{
    w: number;
    h: number;
    paths: ConnectorPath[];
  } | null>(null);

  // Mouse-driven parallax drift for the background ephemera layer.
  const driftXRaw = useMotionValue(0);
  const driftYRaw = useMotionValue(0);
  const driftX = useSpring(driftXRaw, { stiffness: 60, damping: 20, mass: 0.6 });
  const driftY = useSpring(driftYRaw, { stiffness: 60, damping: 20, mass: 0.6 });

  const handleDeskMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    driftXRaw.set(nx * 14); // about ±7px
    driftYRaw.set(ny * 12); // about ±6px
  };

  // Measure cards and headline so connector curves land on real elements.
  useEffect(() => {
    let raf = 0;

    const measure = () => {
      const title = titleRef.current;
      if (!title) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const tr = title.getBoundingClientRect();
      const cx = tr.left + tr.width / 2;
      const cy = tr.top + tr.height / 2;
      const f = (n: number) => n.toFixed(1);
      const paths: ConnectorPath[] = [];

      for (const { card } of DESK_CARDS) {
        const el = cardRefs.current[card];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const tx = r.left + r.width / 2;
        const ty = r.top + r.height / 2;
        const dx = tx - cx;
        const dy = ty - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;

        // Start just outside the headline text (ellipse), end inside the card
        // so the stroke disappears behind the card edge.
        const reach = 1 / Math.hypot(ux / 290, uy / 96);
        const sx = cx + ux * reach;
        const sy = cy + uy * reach;
        const inset = Math.min(90, dist * 0.22);
        const ex = tx - ux * inset;
        const ey = ty - uy * inset;

        const vx = ex - sx;
        const vy = ey - sy;
        const vlen = Math.hypot(vx, vy) || 1;
        const bow = vlen * 0.16;
        const px = (-vy / vlen) * bow;
        const py = (vx / vlen) * bow;
        const c1x = sx + vx * 0.3 + px;
        const c1y = sy + vy * 0.3 + py;
        const c2x = sx + vx * 0.7 + px;
        const c2y = sy + vy * 0.7 + py;

        paths.push({
          card,
          d: `M ${f(sx)} ${f(sy)} C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(ex)} ${f(ey)}`,
        });
      }

      setConnectors({ w, h, paths });
    };

    const schedule = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("resize", schedule);
    const t1 = window.setTimeout(schedule, 400);
    const t2 = window.setTimeout(schedule, 1200);
    document.fonts?.ready.then(schedule).catch(() => {});

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      onMouseMove={handleDeskMouseMove}
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#141519] text-[#F3EFE9] md:h-screen md:overflow-hidden"
    >
      {/* Texture layers */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
      />
      <div
        aria-hidden="true"
        className="edge-vignette pointer-events-none fixed inset-0 z-0"
      />

      {/* ---------- Background connectors & ephemera (desktop) ---------- */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
      >
        {/* Dashed ink connectors, center to each card */}
        {connectors && connectors.paths.length > 0 && (
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${connectors.w} ${connectors.h}`}
            fill="none"
          >
            {connectors.paths.map(({ card, d }, index) => {
              const isActive = hoveredCard === card;
              const isDimmed = hoveredCard !== null && !isActive;
              const accent = CONNECTOR_ACCENT[card];
              const maskId = `connector-reveal-${card}`;
              return (
                <g key={card}>
                  <mask
                    id={maskId}
                    maskUnits="userSpaceOnUse"
                    x={0}
                    y={0}
                    width={connectors.w}
                    height={connectors.h}
                  >
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth={3}
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 1.5,
                        delay: 0.25 + index * 0.12,
                        ease: "easeInOut",
                      }}
                    />
                  </mask>
                  <g mask={`url(#${maskId})`}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={isActive ? accent : "rgba(243,239,233,0.22)"}
                      strokeWidth={isActive ? 1.6 : 1.2}
                      strokeLinecap="round"
                      strokeDasharray="5 7"
                      initial={false}
                      animate={{
                        opacity: isDimmed ? 0.28 : 1,
                        strokeDashoffset: isActive ? [0, -24] : 0,
                      }}
                      transition={
                        isActive
                          ? {
                              strokeDashoffset: {
                                duration: 1.1,
                                repeat: Infinity,
                                ease: "linear",
                              },
                              opacity: { duration: 0.3 },
                            }
                          : {
                              opacity: { duration: 0.3 },
                              strokeDashoffset: { duration: 0.3 },
                            }
                      }
                      style={{
                        filter: isActive
                          ? `drop-shadow(0 0 4px ${accent}) drop-shadow(0 0 11px ${accent}80)`
                          : "none",
                        transition: "filter 0.3s ease",
                      }}
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        )}

        {/* Parallax ephemera: crosshairs, sparkles, breathing warm glow */}
        <motion.div className="absolute inset-0" style={{ x: driftX, y: driftY }}>
          <div className="absolute left-1/2 top-[46%] h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2">
            <motion.div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(212,163,89,0.16) 0%, rgba(200,138,75,0.07) 38%, transparent 70%)",
              }}
              animate={{ opacity: [0.55, 0.9, 0.55], scale: [1, 1.06, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {EPHEMERA.map((mark, index) => (
            <EphemeraMarkView key={index} mark={mark} />
          ))}
        </motion.div>
      </div>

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
          <span>PORTFOLIO INDEX</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-2.5 py-1 text-[10px] tracking-wider text-[#F3EFE9]">
            <span
              className="relative inline-flex h-1.5 w-1.5 items-center justify-center"
              aria-hidden="true"
            >
              <motion.span
                className="absolute inline-flex h-1 w-1 w-full rounded-full bg-[#F3EFE9]"
                animate={{ scale: [1, 2.8], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
              <span className="relative inline-flex h-1 w-1 rounded-full bg-[#F3EFE9]" />
            </span>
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
        <div
          ref={titleRef}
          className="pointer-events-none absolute left-1/2 top-[46%] z-10 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 px-6 text-center"
        >
          <p className="mb-4 font-mono text-[10px] tracking-[0.32em] text-[#9A968E]">
            PORTFOLIO INDEX
          </p>
          <h1 className="font-serif text-5xl leading-none tracking-[-0.02em] text-[#F3EFE9] lg:text-7xl">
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
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-px w-16 bg-[#F3EFE9]/20"
          />
        </div>

        {/* Cards */}
        {DESK_CARDS.map((def) => (
          <DesktopCard
            key={def.card}
            def={def}
            onOpen={setActive}
            onHoverChange={setHoveredCard}
            registerRef={(card, el) => {
              cardRefs.current[card] = el;
            }}
          />
        ))}

        {/* Draggable micro-stickers */}
        <Sticker
          resetKey={resetKey}
          rotate={-6}
          className="left-[29%] top-[16%] rounded-md bg-[#C9973E] px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider text-[#18140E]"
        >
          STUDENT COUNCIL
        </Sticker>

        <Sticker
          resetKey={resetKey}
          rotate={5}
          className="right-[30%] top-[30%] rounded-md bg-[#C9973E] px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider text-[#18140E]"
        >
          MIT MANIPAL
        </Sticker>

        <Sticker
          resetKey={resetKey}
          rotate={3}
          className="graph-paper left-[37%] bottom-[5%] w-[148px] p-2.5 text-[#1C1B18]"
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
          <h1 className="mt-3 font-serif text-5xl leading-none tracking-[-0.02em] text-[#F3EFE9]">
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
            "group relative block w-full rounded-2xl border border-[#F3EFE9]/10 p-5 text-left shadow-[0_6px_12px_rgba(0,0,0,0.45),0_20px_44px_rgba(0,0,0,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-[#7DA6FF]";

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
          <IstClock />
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
