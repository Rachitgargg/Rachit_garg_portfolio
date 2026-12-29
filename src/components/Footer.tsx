const footerLinks = [
  { label: "GitHub", href: "https://github.com/Rachitgargg" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rachit-garg-073186413" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-7">
        <p>© 2026 Rachit Garg</p>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <a
            href="mailto:gargrachit691@gmail.com"
            className="transition-colors hover:text-ink"
          >
            gargrachit691@gmail.com
          </a>
          {footerLinks.map((link) => (
            <span key={link.label} className="inline-flex items-center gap-x-2">
              <span aria-hidden="true">·</span>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
