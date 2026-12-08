import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, ExternalLink, Mail } from "lucide-react";

import { Section } from "@/components/Section";
import { Badge } from "@/components/ui/badge";
import { pick } from "@/content/l10n";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { localizeProject, projectPath } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildMetadata, projectJsonLd } from "@/lib/seo";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

const caseStudies = projects.filter((project) => project.caseStudy);

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);

  if (!project) {
    return buildMetadata({ title: "Project not found", description: "The requested case study does not exist.", path: "/projects" });
  }

  return buildMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path: projectPath(project.slug),
  });
}

/** Panel — same framed card as the Resume page (mono header strip + body). */
function Panel({ file, title, children }: { file: string; title: string; children: React.ReactNode }) {
  return (
    <article className="overflow-hidden rounded-md border border-line bg-elevated/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-center gap-2 border-b border-line-subtle bg-canvas/60 px-4 py-2">
        <span className="mono text-[11px] tracking-[0.16em] text-ink-mono uppercase">{file}</span>
      </div>
      <div className="p-5 md:p-6">
        <h2 className="text-[16px] font-semibold text-ink">{title}</h2>
        <div className="mt-4">{children}</div>
      </div>
    </article>
  );
}

function BulletList({ items, tone = "accent" }: { items: string[]; tone?: "accent" | "positive" }) {
  return (
    <ul className="space-y-2 border-l border-line-subtle pl-3 text-[14px] leading-7 text-ink-soft">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span
            aria-hidden
            className={`mt-2.5 h-1 w-1 shrink-0 rounded-full ${tone === "positive" ? "bg-accent-positive" : "bg-accent"}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="mono">{item}</Badge>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const entry = caseStudies.find((item) => item.slug === slug);

  if (!entry) {
    notFound();
  }

  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);
  const t = dictionary.caseStudyPage;
  const project = localizeProject(entry, locale);
  const file = project.slug.replace(/-/g, "_");
  const nextEntry = caseStudies[(caseStudies.indexOf(entry) + 1) % caseStudies.length];

  return (
    <div className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(entry)) }} />

      <Section
        commandIndex="04"
        command={`project_archive/${file}`}
        eyebrow={`${t.eyebrow} · ${dictionary.filters[project.category]}`}
        title={project.title}
        description={project.description}
        className="pt-16"
      >
        <Link
          href="/projects"
          className="mono mb-6 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.back}
        </Link>

        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-canvas">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div className="grid content-start gap-5">
            <Panel file="role.txt" title={t.role}>
              <p className="text-[14px] leading-7 text-ink-soft">{project.role}</p>
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono mt-4 inline-flex items-center gap-1.5 text-[11.5px] tracking-[0.04em] text-ink-soft transition-colors hover:text-accent"
                >
                  <span aria-hidden className="text-ink-faint">{">"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                  {dictionary.common.visitWebsite}
                </a>
              ) : null}
            </Panel>

            {project.stack.length > 0 ? (
              <Panel file="stack.lock" title={t.stack}>
                <ChipList items={project.stack} />
              </Panel>
            ) : null}

            {project.integrations.length > 0 ? (
              <Panel file="integrations.cfg" title={t.integrations}>
                <ChipList items={project.integrations} />
              </Panel>
            ) : null}
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Panel file="context.md" title={t.context}>
            <p className="text-[14px] leading-7 text-ink-soft">{project.context}</p>
          </Panel>

          <Panel file="build.log" title={t.built}>
            <BulletList items={project.implementation} />
          </Panel>
        </div>

        {project.verification.length > 0 ? (
          <div className="mt-5">
            <Panel file="verify.log" title={t.verification}>
              <BulletList items={project.verification} tone="positive" />
            </Panel>
          </div>
        ) : null}

        {project.screenshots && project.screenshots.length > 0 ? (
          <div className="mt-5">
            <Panel file="screens/" title={t.gallery}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.screenshots.map((src, index) => (
                  <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-sm border border-line-subtle bg-canvas">
                    <Image
                      src={src}
                      alt={`${project.title} — ${index + 1}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        ) : null}

        {/* Closing panel — a next step at the point of highest interest */}
        <div className="mt-8 overflow-hidden rounded-md border border-accent/35 bg-elevated/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center gap-2 border-b border-line-subtle bg-canvas/60 px-4 py-2">
            <span className="mono flex-1 text-[11px] tracking-[0.16em] text-ink-mono uppercase">
              <span aria-hidden className="text-ink-faint">$ </span>next_step.sh
            </span>
          </div>
          <div className="flex flex-col gap-6 p-5 md:flex-row md:items-center md:justify-between md:p-6">
            <div>
              <h2 className="text-[18px] font-semibold text-ink">{t.closingTitle}</h2>
              <p className="mt-1.5 max-w-xl text-[14px] leading-6 text-ink-soft">{t.closingText}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex h-9 items-center rounded-sm bg-accent px-4 text-[14px] font-medium text-canvas transition-colors hover:bg-accent-warning"
              >
                <span aria-hidden className="mono mr-2 text-canvas/70">{">"}</span>
                {t.discuss}
                <Mail className="ml-2 h-4 w-4" />
              </Link>
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex h-9 items-center rounded-sm border border-line px-4 text-[14px] text-ink transition-colors hover:border-accent/50 hover:bg-accent-soft hover:text-accent"
              >
                <span aria-hidden className="mono mr-2 text-ink-faint">{">"}</span>
                {dictionary.common.downloadCv}
                <Download className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
          {nextEntry && nextEntry.slug !== entry.slug ? (
            <Link
              href={projectPath(nextEntry.slug)}
              className="group flex items-center justify-between gap-3 border-t border-line-subtle bg-canvas/55 px-5 py-3 transition-colors hover:bg-bezel/30"
            >
              <span className="mono text-[10.5px] tracking-[0.18em] text-ink-faint uppercase">{t.next}</span>
              <span className="inline-flex items-center gap-2 text-[14px] text-ink transition-colors group-hover:text-accent">
                {pick(nextEntry.title, locale)}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ) : null}
        </div>
      </Section>
    </div>
  );
}
