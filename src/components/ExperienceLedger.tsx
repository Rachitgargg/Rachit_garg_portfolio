import type { ReactNode } from "react";
import {
  achievements,
  certifications,
  education,
  experience,
  leadership,
  skills,
} from "@/data/ledger";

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
                <ul className="mt-4 space-y-2.5">
                  {entry.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70"
                        aria-hidden="true"
                      />
                      <span className="max-w-2xl">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </LedgerRow>

        {/* Leadership */}
        <LedgerRow label="LEADERSHIP">
          <ul className="space-y-8">
            {leadership.map((entry) => (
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

        {/* Achievements */}
        <LedgerRow label="ACHIEVEMENTS">
          <ul className="space-y-6">
            {achievements.map((achievement) => (
              <li key={achievement.title} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-base font-medium tracking-tight text-ink">
                    {achievement.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {achievement.event}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {achievement.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </LedgerRow>

        {/* Certifications */}
        <LedgerRow label="CERTIFICATIONS">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium tracking-tight text-ink md:text-[15px]">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {cert.issuer}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {cert.date}
                </span>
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
                  {entry.focus}
                </p>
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
