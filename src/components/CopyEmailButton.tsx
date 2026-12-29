"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export const EMAIL = "gargrachit691@gmail.com";

type CopyEmailButtonProps = {
  className?: string;
  /** Text color class used while the label shows "Copied ✓". */
  accentClassName?: string;
  showIcon?: boolean;
};

export default function CopyEmailButton({
  className = "",
  accentClassName = "text-[#7DA6FF]",
  showIcon = true,
}: CopyEmailButtonProps) {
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
      }, 2000);
    } catch {
      // Clipboard blocked: do nothing, the email stays visible.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${EMAIL}`}
      title={copied ? "Copied" : "Click to copy email"}
      className={`inline-flex items-center gap-1.5 transition-colors ${
        copied ? accentClassName : ""
      } ${className}`}
    >
      <span aria-live="polite">{copied ? "Copied ✓" : EMAIL}</span>
      {showIcon &&
        (copied ? (
          <Check className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Copy className="h-3 w-3" aria-hidden="true" />
        ))}
    </button>
  );
}
