import type { ExperienceEntry, ExperienceItem } from "@/content/experience";
import { formatPeriod, pick, pickAll, type Locale } from "@/content/l10n";
import type { MetricEntry } from "@/content/metrics";
import { profile, type PrincipleEntry } from "@/content/profile";
import type { ProjectEntry, ProjectItem } from "@/content/projects";
import type { SkillGroup, SkillGroupEntry } from "@/content/skills";

/**
 * Adapters from the bilingual `content/` entries to the already-localized
 * shapes the UI components render. Components keep their props unchanged;
 * only the page (server) or section (client) picks the locale.
 */

/** "2026.12" — shown in the navbar, boot log and hero header. */
export const siteVersion = profile.updatedAt.slice(0, 7).replace("-", ".");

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

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}

export function localizeProject(entry: ProjectEntry, locale: Locale): ProjectItem {
  return {
    slug: entry.slug,
    title: pick(entry.title, locale),
    subtitle: pick(entry.subtitle, locale),
    description: pick(entry.description, locale),
    context: pick(entry.context, locale),
    implementation: pickAll(entry.built, locale),
    stack: entry.stack,
    integrations: pickAll(entry.integrations, locale),
    role: pick(entry.role, locale),
    verification: pickAll(entry.verification, locale),
    category: entry.category,
    tags: pickAll(entry.tags ?? entry.stack, locale),
    image: entry.image,
    video: entry.video,
    screenshots: entry.screenshots,
    featured: entry.featured,
    caseStudy: entry.caseStudy,
    seo: entry.seo,
    links: {
      demo: entry.demo,
      caseStudy: entry.caseStudy ? projectPath(entry.slug) : undefined,
    },
  };
}

export function localizeProjects(entries: readonly ProjectEntry[], locale: Locale): ProjectItem[] {
  return entries.map((entry) => localizeProject(entry, locale));
}

export type Metric = { value: string; label: string; meta: string };

export function localizeMetrics(entries: readonly MetricEntry[], locale: Locale): Metric[] {
  return entries.map((entry) => ({
    value: entry.value,
    label: pick(entry.label, locale),
    meta: pick(entry.meta, locale),
  }));
}
