import { experience } from "@/content/experience";
import { formatPeriod, formatYearMonth } from "@/content/l10n";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { projectPath } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

/**
 * /llms.txt — plain-text summary for AI assistants (llmstxt.org format).
 * Generated from the same CV-synced `content/` files as the pages, so it
 * cannot drift from the site or the CV.
 */
export const dynamic = "force-static";

const en = (value: string | { en: string }) => (typeof value === "string" ? value : value.en);

export function GET() {
  const base = siteConfig.url;

  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.headlineFull}. Based in ${profile.location.en}. ${profile.yearsOfExperience} years of experience (since ${formatYearMonth(profile.careerStart, "en")}).`,
    "",
    profile.shortAbout.en,
    "",
    ...profile.about.map((paragraph) => paragraph.en),
    "",
    "## Pages",
    "",
    `- [Home](${base}/): overview, experience, featured projects, skills, contact`,
    `- [Resume](${base}/resume): full experience timeline, skills, education, languages`,
    `- [Projects](${base}/projects): all projects with case studies`,
    `- [CV (PDF)](${base}${profile.resumePath.split("?")[0]}): downloadable CV`,
    `- [Blog](${base}/blog): engineering notes`,
    "",
    "## Experience",
    "",
    ...experience.map(
      (entry) => `- ${entry.role.en} — ${entry.company} — ${formatPeriod(entry.start, entry.end, "en")}`,
    ),
    "",
    "## Case studies",
    "",
    ...projects
      .filter((project) => project.caseStudy)
      .map((project) => `- [${en(project.title)}](${base}${projectPath(project.slug)}): ${project.description.en}`),
    "",
    "## Skills",
    "",
    ...skills.map((group) => `- ${group.title.en}: ${group.skills.map(en).join(", ")}`),
    "",
    "## Languages",
    "",
    ...profile.languages.map((language) => `- ${language.name.en}: ${language.level.en}`),
    "",
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    ...profile.socials.filter((social) => social.label !== "Email").map((social) => `- ${social.label}: ${social.href}`),
    `- Website: ${profile.website}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
