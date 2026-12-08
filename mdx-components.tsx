import type { MDXComponents } from "mdx/types";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * MDX elements in the ALBOT-OS palette (tokens only — no light/`dark:`
 * variants: the site is dark-only). Code blocks are styled by
 * rehype-pretty-code + the `[data-rehype-pretty-code-*]` rules in globals.css.
 */
export const mdxComponents: MDXComponents = {
  h1: ({ className, ...props }) => (
    <h1 className={cn("mt-10 text-3xl font-semibold tracking-[-0.01em] text-ink", className)} {...props} />
  ),
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        "mt-12 flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.01em] text-ink",
        "before:font-mono before:text-[13px] before:font-normal before:text-accent before:content-['##']",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3 className={cn("mt-8 text-xl font-semibold text-ink", className)} {...props} />
  ),
  p: ({ className, ...props }) => (
    <p className={cn("mt-5 text-[16px] leading-8 text-ink-soft", className)} {...props} />
  ),
  a: ({ className, href = "", ...props }) => (
    <Link
      href={href}
      className={cn("text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent", className)}
      {...props}
    />
  ),
  strong: ({ className, ...props }) => <strong className={cn("font-semibold text-ink", className)} {...props} />,
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        "mt-5 space-y-2 border-l border-line-subtle pl-4 text-[16px] leading-7 text-ink-soft",
        "[&>li]:relative [&>li]:pl-3 [&>li]:before:absolute [&>li]:before:top-3 [&>li]:before:left-0 [&>li]:before:h-1 [&>li]:before:w-1 [&>li]:before:rounded-full [&>li]:before:bg-accent [&>li]:before:content-['']",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        "mt-5 list-decimal space-y-2 pl-6 text-[16px] leading-7 text-ink-soft marker:font-mono marker:text-accent",
        className,
      )}
      {...props}
    />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn("mt-6 border-l-2 border-accent/60 bg-accent-soft/40 py-2 pl-5 text-ink-soft", className)}
      {...props}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      className={cn(
        "mt-6 overflow-x-auto rounded-md border border-line bg-canvas p-5 text-[13.5px] leading-6",
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }) => (
    <code
      className={cn(
        // Inline code only; code inside <pre> keeps the highlighter's styling.
        "mono text-[0.9em] [:not(pre)>&]:rounded-sm [:not(pre)>&]:border [:not(pre)>&]:border-line-subtle [:not(pre)>&]:bg-elevated [:not(pre)>&]:px-1.5 [:not(pre)>&]:py-0.5 [:not(pre)>&]:text-accent",
        className,
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }) => <hr className={cn("my-10 border-line-subtle", className)} {...props} />,
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}
