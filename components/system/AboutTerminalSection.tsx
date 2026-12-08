"use client";

import { motion } from "framer-motion";

import { TerminalWindow } from "@/components/system/TerminalWindow";
import { Container } from "@/components/Container";
import { useI18n } from "@/components/providers/language-provider";
import { releasePipeline } from "@/content/architecture";
import { pick } from "@/content/l10n";
import { fadeUp, revealOnScroll, staggerContainer } from "@/lib/motion";

type WhyChooseItem = {
  id: string;
  title: string;
  description: string;
  outcome: string;
};

type AboutTerminalSectionProps = {
  whyChooseItems: WhyChooseItem[];
  eyebrow: string;
  title: string;
  description: string;
  blueprintTitle: string;
  blueprintDescription: string;
  /** Section number in the `// NN — ./whoami` header. */
  commandIndex?: string;
};

/**
 * AboutTerminalSection — `./whoami` retro terminal panel.
 *
 *   - Left: `man principles` — every principle is visible at once (title,
 *     description, outcome). No selection widget: nothing is hidden behind
 *     a click, and there is no fake keyboard affordance.
 *   - Right: `release.pipeline` — how Ciprian ships to production, step by
 *     step, from CV facts (content/architecture.ts). It replaces a second
 *     copy of the hero diagram that was still on the pre-ALBOT palette.
 */
export function AboutTerminalSection({
  whyChooseItems,
  eyebrow,
  title,
  description,
  blueprintTitle,
  blueprintDescription,
  commandIndex = "02",
}: AboutTerminalSectionProps) {
  const { dictionary, locale } = useI18n();

  return (
    <section id="about" className="relative py-20 md:py-28">
      <Container>
        {/* Section command header */}
        <motion.header
          variants={staggerContainer}
          {...revealOnScroll}
          className="mb-10 max-w-3xl"
        >
          <motion.div
            variants={fadeUp}
            className="mono mb-5 flex items-center gap-2 text-[11px] tracking-[0.2em] text-ink-mono uppercase"
          >
            <span className="text-ink-faint">{"//"}</span>
            <span className="text-ink-faint">{commandIndex} —</span>
            <span>./whoami</span>
            <span aria-hidden className="ml-2 hairline w-12" />
            <span className="text-ink-faint">{eyebrow}</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-semibold tracking-[-0.01em] text-ink md:text-5xl"
          >
            {title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-5 text-[15.5px] leading-8 text-ink-soft md:text-[17px]"
          >
            {description}
          </motion.p>
        </motion.header>

        {/* Two-column terminal pair */}
        <motion.div
          variants={staggerContainer}
          {...revealOnScroll}
          className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8"
        >
          {/* Left — principles (`man principles`), all visible */}
          <motion.div variants={fadeUp}>
            <TerminalWindow
              title="albot-os ~ man principles"
              badge="DOCS"
              badgeTone="amber"
              promptText={`> ${whyChooseItems.length} ${dictionary.home.why.entries}`}
              bodyClassName="p-0 md:p-0"
            >
              <ul aria-label={dictionary.home.why.principlesLabel} className="divide-y divide-line-subtle">
                {whyChooseItems.map((item, index) => (
                  <li key={item.id} className="flex items-start gap-4 px-4 py-4 md:px-5 md:py-5">
                    <span
                      aria-hidden
                      className="mono mt-0.5 inline-flex w-10 shrink-0 items-center gap-1 text-[10.5px] tracking-[0.18em] text-accent uppercase"
                    >
                      {String(index + 1).padStart(2, "0")}
                      <span>/</span>
                    </span>
                    <div className="flex-1">
                      <h3 className="text-[15px] font-medium text-ink md:text-[16px]">{item.title}</h3>
                      <p className="mt-1 text-[13.5px] leading-6 text-ink-soft">{item.description}</p>
                      <p className="mono mt-2 text-[12.5px] leading-5 text-accent-positive">
                        <span aria-hidden>→ </span>
                        {item.outcome}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </TerminalWindow>
          </motion.div>

          {/* Right — release pipeline */}
          <motion.div variants={fadeUp}>
            <TerminalWindow
              title="albot-os ~ release.pipeline"
              badge="CI/CD"
              badgeTone="cyan"
              promptText={`> ${dictionary.home.why.pipelinePrompt}`}
              bodyClassName="p-4 md:p-5"
            >
              <ol className="relative space-y-1">
                {/* Rail joining the steps */}
                <span aria-hidden className="absolute top-3 bottom-3 left-[13px] w-px bg-linear-to-b from-accent/60 via-accent/25 to-accent-positive/50" />
                {releasePipeline.map((step, index) => (
                  <li key={step.id} className="relative flex items-start gap-4 py-2.5">
                    <span
                      aria-hidden
                      className="mono relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-sm border border-accent/45 bg-canvas text-[10.5px] text-accent"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-[14.5px] font-medium text-ink">{pick(step.title, locale)}</p>
                      <p className="mono mt-1 text-[11.5px] leading-5 tracking-[0.02em] text-ink-mono">
                        {pick(step.meta, locale)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-col gap-2 border-t border-line-subtle px-1 pt-4">
                <h3 className="text-[16px] font-medium text-ink">{blueprintTitle}</h3>
                <p className="text-[13.5px] leading-6 text-ink-soft">{blueprintDescription}</p>
              </div>
            </TerminalWindow>
          </motion.div>
        </motion.div>

        {/* Bottom command rail */}
        <motion.div
          variants={fadeUp}
          {...revealOnScroll}
          className="mt-8 flex flex-wrap items-center gap-3 border-t border-line-subtle pt-5 mono text-[10.5px] tracking-[0.18em] text-ink-faint uppercase"
        >
          <span className="text-ink-mono">$</span>
          <span>cat principles.log</span>
          <span aria-hidden className="hairline flex-1" />
          <span className="text-ink-mono">
            {whyChooseItems.length} {dictionary.home.why.entries}
          </span>
        </motion.div>
      </Container>
    </section>
  );
}
