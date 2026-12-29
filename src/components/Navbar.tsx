import { FileText, Mail } from "lucide-react";

const navLinks = [
  { label: "Work", href: "#work", external: false },
  { label: "Experience", href: "#experience", external: false },
  { label: "Resume", href: "/resume.pdf", external: true },
  { label: "Email", href: "mailto:gargrachit691@gmail.com", external: false },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6 md:h-16 md:px-10">
        <a
          href="#top"
          className="text-sm font-medium tracking-tight text-ink transition-colors hover:text-accent md:text-base"
        >
          Rachit Garg
        </a>

        <ul className="flex items-center gap-3.5 font-mono text-xs text-muted sm:gap-5 md:gap-7 md:text-[13px]">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              >
                {link.label === "Resume" && (
                  <FileText className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
                )}
                {link.label === "Email" && (
                  <Mail className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
                )}
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
