"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type TypewriterTextProps = {
  /** The full string to type out. */
  text: string;
  /** Characters typed per second. Defaults to 32 (~31ms/char). */
  speed?: number;
  /** Delay before typing starts, in ms. */
  delay?: number;
  /** Show a blinking cursor after typing finishes. */
  cursor?: boolean;
  /** Cursor color tone. */
  cursorTone?: "amber" | "green";
  /** Fired once the line finishes typing. */
  onDone?: () => void;
  className?: string;
};

/**
 * TypewriterText — types a string out character-by-character. Respects
 * `prefers-reduced-motion`: when set, the full string appears immediately
 * and `onDone` fires on next tick.
 *
 * The component renders the typed substring as a `<span>` so it can sit
 * inline with surrounding markup (e.g. `> booting...` lines).
 */
export function TypewriterText({
  text,
  speed = 32,
  delay = 0,
  cursor = false,
  cursorTone = "amber",
  onDone,
  className,
}: TypewriterTextProps) {
  const reducedMotion = useReducedMotion();
  const [typedOutput, setTypedOutput] = useState("");
  const [typedDone, setTypedDone] = useState(false);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  });

  // Reduced motion shows the full string immediately (derived during render,
  // so no synchronous setState in the effect is needed).
  const output = reducedMotion ? text : typedOutput;
  const done = reducedMotion ? true : typedDone;

  useEffect(() => {
    if (reducedMotion) {
      const id = window.setTimeout(() => onDoneRef.current?.(), 0);
      return () => window.clearTimeout(id);
    }

    let cancelled = false;
    let index = 0;
    let intervalId = 0;
    const intervalMs = Math.max(8, Math.round(1000 / speed));

    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        if (cancelled) return;
        index += 1;
        setTypedOutput(text.slice(0, index));
        if (index >= text.length) {
          window.clearInterval(intervalId);
          setTypedDone(true);
          onDoneRef.current?.();
        }
      }, intervalMs);
    }, delay);

    // Clear both timers: unmounting mid-typing must not leave a live interval.
    return () => {
      cancelled = true;
      window.clearTimeout(startId);
      window.clearInterval(intervalId);
    };
  }, [text, speed, delay, reducedMotion]);

  return (
    <span className={cn("whitespace-pre-wrap", className)}>
      {/* Screen readers get the full text once, not a partially typed string. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden>{output}</span>
      {cursor && done ? (
        <span
          aria-hidden
          className={cn("term-cursor", cursorTone === "green" && "term-cursor-green")}
        />
      ) : null}
    </span>
  );
}
