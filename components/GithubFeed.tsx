"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ro } from "date-fns/locale";
import {
  Activity,
  AlertCircle,
  GitBranchPlus,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Package,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import type { GithubEventItem } from "@/lib/github";
import { fadeUp, staggerContainer } from "@/lib/motion";

import { useI18n } from "@/components/providers/language-provider";

const iconByType = {
  push: GitCommitHorizontal,
  pull_request: GitPullRequest,
  issue: AlertCircle,
  fork: GitFork,
  star: Star,
  create: GitBranchPlus,
  release: Package,
  other: Activity,
};

type GithubResponse = {
  events?: GithubEventItem[];
  error?: string;
};

function GithubSkeleton() {
  return (
    <ul className="space-y-3" aria-hidden>
      {Array.from({ length: 4 }).map((_, index) => (
        <li key={`github-skeleton-${index}`} className="h-[66px] animate-pulse rounded-md border border-line-subtle bg-elevated/60" />
      ))}
    </ul>
  );
}

/**
 * GithubFeed — recent public GitHub events.
 * Most client work lives in private repositories, so the public feed can be
 * empty; `onUnavailable` lets the parent hide the whole section instead of
 * showing an empty "no events" block or a raw error.
 */
export function GithubFeed({ limit = 10, onUnavailable }: { limit?: number; onUnavailable?: () => void }) {
  const { dictionary, locale } = useI18n();
  const [events, setEvents] = useState<GithubEventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      setLoading(true);
      setError(null);

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 5000);

      try {
        const response = await fetch(`/api/github?limit=${limit}`, {
          signal: controller.signal,
        });
        const data = (await response.json()) as GithubResponse;

        if (!response.ok || !data.events) {
          throw new Error(data.error ?? dictionary.github.failed);
        }

        if (active) {
          setEvents(data.events);
        }
      } catch (err) {
        if (active) {
          const isAbort = err instanceof DOMException && err.name === "AbortError";
          setError(isAbort ? dictionary.github.timeout : err instanceof Error ? err.message : dictionary.github.failed);
          setEvents([]);
        }
      } finally {
        clearTimeout(timeoutId);
        if (active) {
          setLoading(false);
        }
      }
    }

    loadEvents();

    return () => {
      active = false;
    };
  }, [dictionary.github.failed, dictionary.github.timeout, limit]);

  const unavailable = !loading && (Boolean(error) || events.length === 0);
  useEffect(() => {
    if (unavailable) onUnavailable?.();
  }, [unavailable, onUnavailable]);

  const content = useMemo(() => {
    if (loading) {
      return <GithubSkeleton />;
    }

    if (error || !events.length) {
      // Parent hides the section; this text only shows if no parent does.
      return <p className="mono text-[12px] text-ink-faint">{error ?? dictionary.github.noEvents}</p>;
    }

    return (
      <motion.ul variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
        {events.map((event) => {
          const Icon = iconByType[event.type] ?? Activity;

          return (
            <motion.li key={event.id} variants={fadeUp}>
              <Link
                href={event.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-md border border-line bg-elevated/95 p-4 transition-colors hover:border-accent/45"
              >
                <span className="mt-0.5 rounded-sm border border-line bg-canvas/60 p-1.5 text-accent">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block text-[14px] font-medium text-ink">{event.title}</span>
                  <span className="mono mt-1 block text-[11px] tracking-[0.04em] text-ink-faint">
                    {formatDistanceToNow(new Date(event.createdAt), {
                      addSuffix: true,
                      locale: locale === "ro" ? ro : undefined,
                    })}
                  </span>
                </span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    );
  }, [dictionary.github.noEvents, error, events, loading, locale]);

  return <div>{content}</div>;
}
