"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

type CopyEmailProps = {
  email: string;
};

export function CopyEmail({ email }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setStatusMessage("Email copied");
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
        setStatusMessage("");
      }, 2000);
    } catch {
      setCopied(false);
      setStatusMessage(`Copy failed, email is ${email}`);
    }
  }

  return (
    <div className="glass inline-flex max-w-full flex-nowrap items-center gap-2 rounded-full py-1.5 pr-1.5 pl-4 sm:gap-3 sm:py-2 sm:pr-2 sm:pl-6">
      <Mail aria-hidden="true" className="size-4 shrink-0 text-violet-300" />
      <span className="min-w-0 truncate font-mono text-xs sm:text-sm">
        {email}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition duration-300 hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4 text-emerald-300" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {statusMessage}
      </span>
    </div>
  );
}
