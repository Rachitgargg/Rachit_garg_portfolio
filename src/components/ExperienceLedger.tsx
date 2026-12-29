import type { ReactNode } from "react";
import { education, experience, honors, skills } from "@/data/ledger";

function LedgerRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-5 border-b border-hairline py-8 md:grid-cols-12 md:py-10">
      <h3 className="font-mono text-xs tracking-widest text-muted md:col-span-3">
        {label}
      </h3>
      <div className="min-w-0 md:col-span-9">{children}</div>
    </div>
  );
}

export default function ExperienceLedger() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-hairline py-14 md:py-20"
    >
      <h2 className="font-mono text-xs tracking-widest text-muted">
        02 / EXPERIENCE &amp; LEDGER
      </h2>

      <div className="mt-8 border-t border-hairline md:mt-10">
        {/* Experience */}
        <LedgerRow label="EXPERIENCE">
          <ul className="space-y-8">
            {experience.map((entry) => (
              <li key={`${entry.role}-${entry.org}`}>
                <p className="font-mono text-xs text-muted">{entry.period}</p>
                <p className="mt-2 text-base font-medium tracking-tight text-ink">
                  {entry.role}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">{entry.org}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {entry.highlight}
                </p>
              </li>
            ))}
          </ul>
        </LedgerRow>

        {/* Education */}
        <LedgerRow label="EDUCATION">
          <ul className="space-y-8">
            {education.map((entry) => (
              <li key={entry.degree}>
                <p className="font-mono text-xs text-muted">{entry.period}</p>
                <p className="mt-2 text-base font-medium tracking-tight text-ink">
                  {entry.degree}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {entry.institution}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Focus: {entry.focus}
                </p>
              </li>
            ))}
          </ul>
        </LedgerRow>

        {/* Honors */}
        <LedgerRow label="HONORS">
          <ul className="space-y-5">
            {honors.map((honor) => (
              <li key={honor.title} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-medium tracking-tight text-ink">
                    {honor.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {honor.event}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </LedgerRow>

        {/* Stack */}
        <LedgerRow label="STACK">
          <div className="space-y-6">
            {skills.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-3 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-start sm:gap-6"
              >
                <h4 className="font-mono text-xs text-muted sm:pt-1">
                  {group.category}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-hairline bg-surface/50 px-2.5 py-1 font-mono text-[11px] text-ink/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </LedgerRow>
      </div>
    </section>
  );
}
