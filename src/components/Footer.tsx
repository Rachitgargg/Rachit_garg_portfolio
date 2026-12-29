"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const EMAIL = "gargrachit691@gmail.com";
const RESET_MS = 2000;

const footerLinks = [
  { label: "GitHub", href: "https://github.com/Rachitgargg" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rachit-garg-073186413" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, RESET_MS);
    } catch {
      // Clipboard blocked: do nothing, the email stays visible.
    }
  };

  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-7">
        <p>© 2026 Rachit Garg</p>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy email address ${EMAIL}`}
            title={copied ? "Copied" : "Click to copy email"}
            className={`inline-flex items-center gap-1.5 transition-colors hover:text-ink ${
              copied ? "text-accent hover:text-accent" : ""
            }`}
          >
            <span aria-live="polite">{copied ? "Copied ✓" : EMAIL}</span>
            {copied ? (
              <Check className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
          </button>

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
