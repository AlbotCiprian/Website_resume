import type { ExperienceEntry, ExperienceItem } from "@/content/experience";
import { formatPeriod, pick, pickAll, type Locale } from "@/content/l10n";
import type { MetricEntry } from "@/content/metrics";
import type { PrincipleEntry } from "@/content/profile";
import type { SkillGroup, SkillGroupEntry } from "@/content/skills";

/**
 * Adapters from the bilingual `content/` entries to the already-localized
 * shapes the UI components render. Components keep their props unchanged;
 * only the page (server) or section (client) picks the locale.
 */

export function localizeExperience(entries: readonly ExperienceEntry[], locale: Locale): ExperienceItem[] {
  return entries.map((entry) => ({
    id: entry.id,
    role: pick(entry.role, locale),
    company: entry.company,
    period: formatPeriod(entry.start, entry.end, locale),
    location: pick(entry.note, locale),
    type: pick(entry.domain, locale),
    bullets: [
      ...pickAll(entry.bullets, locale),
      ...(entry.projects ?? []).map(
        (project) => `${pick(project.name, locale)}: ${pick(project.summary, locale)}`,
      ),
    ],
    tags: entry.tags,
  }));
}

export function localizeSkills(groups: readonly SkillGroupEntry[], locale: Locale): SkillGroup[] {
  return groups.map((group) => ({
    id: group.id,
    group: pick(group.title, locale),
    summary: pick(group.summary, locale),
    mod: group.mod,
    skills: pickAll(group.skills, locale),
  }));
}

export type Principle = { id: string; title: string; description: string; outcome: string };

export function localizePrinciples(entries: readonly PrincipleEntry[], locale: Locale): Principle[] {
  return entries.map((entry) => ({
    id: entry.id,
    title: pick(entry.title, locale),
    description: pick(entry.description, locale),
    outcome: pick(entry.outcome, locale),
  }));
}

export type Metric = { value: string; label: string; meta: string };

export function localizeMetrics(entries: readonly MetricEntry[], locale: Locale): Metric[] {
  return entries.map((entry) => ({
    value: entry.value,
    label: pick(entry.label, locale),
    meta: pick(entry.meta, locale),
  }));
}
