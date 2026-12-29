"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  accentClassName = "text-[#8FB7A0]",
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
      }, 1500);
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
      <span className="relative inline-flex items-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "copied" : "email"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="inline-block whitespace-nowrap"
          >
            {copied ? "Copied ✓" : EMAIL}
          </motion.span>
        </AnimatePresence>
      </span>
      {showIcon &&
        (copied ? (
          <Check className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Copy className="h-3 w-3" aria-hidden="true" />
        ))}
    </button>
  );
}
