"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

type CopyState = "idle" | "copied" | "failed";

/**
 * CopyEmail — the address as real, selectable text (mailto link) plus a
 * copy button. Many visitors have no mail client wired to `mailto:`; the
 * copy button and the visible address cover them. The result is announced
 * through a polite live region.
 */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const { dictionary } = useI18n();
  const [state, setState] = useState<CopyState>("idle");
  const resetRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetRef.current), []);

  async function copy() {
    let next: CopyState = "failed";
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        next = "copied";
      }
    } catch {
      next = "failed";
    }
    setState(next);
    window.clearTimeout(resetRef.current);
    resetRef.current = window.setTimeout(() => setState("idle"), 2500);
  }

  const message =
    state === "copied" ? dictionary.common.copied : state === "failed" ? dictionary.common.copyFailed : "";

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <a
        href={`mailto:${email}`}
        className="mono break-all text-[13.5px] text-ink transition-colors hover:text-accent"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={dictionary.common.copyEmail}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-sm border px-2.5 mono text-[10.5px] tracking-[0.16em] uppercase transition-colors",
          state === "copied"
            ? "border-accent-positive/50 text-accent-positive"
            : "border-line text-ink-soft hover:border-accent/50 hover:bg-accent-soft hover:text-accent",
        )}
      >
        {state === "copied" ? <Check aria-hidden className="h-3.5 w-3.5" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
        <span aria-hidden>{state === "copied" ? dictionary.common.copied : dictionary.common.copy}</span>
      </button>
      <span role="status" aria-live="polite" className="mono text-[11px] text-ink-mono">
        {state === "failed" ? message : <span className="sr-only">{message}</span>}
      </span>
    </div>
  );
}
