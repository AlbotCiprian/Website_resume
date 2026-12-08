import type { Metadata } from "next";

import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import type { ProjectEntry } from "@/content/projects";
import { skills } from "@/content/skills";
import { projectPath } from "@/lib/content";
import { absoluteUrl } from "@/lib/utils";

/**
 * SEO + structured data. Everything factual is generated from `content/`
 * (the CV-synced data layer) — never hardcode a title, skill or employer here.
 */
export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | ${profile.headline}`,
  description: `${profile.headline} (${profile.stackLine}). ${profile.yearsOfExperience} years building APIs, React front ends, PostgreSQL and integrations for banking, public sector and e-commerce.`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Must stay a raster 1200x630 image — LinkedIn/X/Facebook/Slack and AI link
  // previews do not render SVG. Regenerate from docs/og-template.html.
  ogImage: "/og-image.png",
  creator: profile.name,
  keywords: [
    profile.headline,
    "Senior Backend Engineer",
    "Full Stack Engineer",
    "Node.js",
    "TypeScript",
    ".NET",
    "C#",
    "React",
    "PostgreSQL",
    "Docker",
    "Nginx",
    "CI/CD",
    "Chișinău",
    "Moldova",
  ],
};

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  /** Raster (PNG/JPG) only — social previews ignore SVG. Defaults to the site OG image. */
  image?: string;
};

export function buildMetadata({ title, description, path = "/", image }: BuildMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = absoluteUrl(image ?? siteConfig.ogImage);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@AlbotCiprian",
    },
  };
}

const personId = () => `${siteConfig.url}/#person`;

/** Up to six skills per CV group, EN — keeps `knowsAbout` focused. */
function knowsAbout(): string[] {
  const items = skills.flatMap((group) =>
    group.skills.slice(0, 6).map((skill) => (typeof skill === "string" ? skill : skill.en)),
  );
  return [...new Set(items)];
}

export function personJsonLd() {
  const current = experience.find((entry) => entry.end === "present" || entry.end >= profile.updatedAt.slice(0, 7));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(),
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.shortAbout.en,
    url: siteConfig.url,
    image: absoluteUrl(profile.avatar),
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.city,
      addressCountry: profile.countryCode,
    },
    worksFor: current
      ? {
          "@type": "Organization",
          name: current.company,
        }
      : undefined,
    alumniOf: profile.education.map((item) => ({
      "@type": "EducationalOrganization",
      name: item.school,
    })),
    knowsLanguage: ["ro", "en", "ru"],
    knowsAbout: knowsAbout(),
    sameAs: profile.socials.filter((social) => social.label !== "Email").map((social) => social.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} — Portfolio`,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: ["en", "ro"],
    author: { "@id": personId() },
  };
}

/** For /resume — the page recruiters land on. */
export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/resume"),
    dateModified: profile.updatedAt,
    mainEntity: personJsonLd(),
  };
}

type ArticleJsonLdInput = {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
};

export function articleJsonLd({ title, description, slug, publishedAt }: ArticleJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: publishedAt,
    author: {
      "@type": "Person",
      "@id": personId(),
      name: profile.name,
    },
    image: absoluteUrl(siteConfig.ogImage),
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
    publisher: {
      "@type": "Person",
      "@id": personId(),
      name: profile.name,
    },
  };
}

function projectUrl(project: ProjectEntry) {
  return absoluteUrl(project.caseStudy ? projectPath(project.slug) : `/projects#${project.slug}`);
}

function projectCreativeWork(project: ProjectEntry) {
  return {
    "@type": "CreativeWork",
    name: project.seo.title,
    headline: typeof project.title === "string" ? project.title : project.title.en,
    alternativeHeadline: project.subtitle.en,
    description: project.seo.description,
    image: absoluteUrl(project.image),
    url: projectUrl(project),
    sameAs: project.demo,
    keywords: project.seo.keywords.join(", "),
    genre: project.category,
    creator: { "@type": "Person", "@id": personId(), name: profile.name },
    inLanguage: "en",
  };
}

export function projectJsonLd(project: ProjectEntry) {
  return {
    "@context": "https://schema.org",
    ...projectCreativeWork(project),
  };
}

export function projectsJsonLd(items: ProjectEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Selected engineering projects by ${profile.name}`,
    itemListElement: items.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: projectCreativeWork(project),
    })),
  };
}
