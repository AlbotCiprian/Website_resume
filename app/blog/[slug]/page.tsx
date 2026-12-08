import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Container } from "@/components/Container";
import { Badge } from "@/components/ui/badge";
import { getServerDictionary, getServerLocale } from "@/lib/i18n-server";
import { getAdjacentPosts, getPostBySlug, getPostSlugs } from "@/lib/mdx";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const { meta } = await getPostBySlug(slug);
    const base = buildMetadata({
      title: meta.title,
      description: meta.description,
      // Covers are SVG; social previews need the raster site OG image.
      path: `/blog/${meta.slug}`,
    });

    return {
      ...base,
      openGraph: {
        ...base.openGraph,
        type: "article",
        publishedTime: meta.date,
      },
    };
  } catch {
    return buildMetadata({
      title: "Post not found",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  let post;

  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  const [adjacent, dictionary, locale] = await Promise.all([
    getAdjacentPosts(slug),
    getServerDictionary(),
    getServerLocale(),
  ]);

  const { content, meta } = post;
  const jsonLd = articleJsonLd({
    title: meta.title,
    description: meta.description,
    slug: meta.slug,
    publishedAt: meta.date,
  });

  const dateLabel = new Date(meta.date).toLocaleDateString(locale === "ro" ? "ro-RO" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="pb-24 pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container className="max-w-4xl">
        <Link
          href="/blog"
          className="mono inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dictionary.blogPage.backToBlog}
        </Link>

        <header className="mt-6 border-b border-line-subtle pb-8">
          <p className="mono flex items-center gap-2 text-[11px] tracking-[0.2em] text-ink-mono uppercase">
            <span className="text-ink-faint">{"//"}</span>
            <span>technical_notes/{meta.slug.replace(/-/g, "_")}.mdx</span>
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {meta.tags.map((tag) => (
              <Badge key={tag} variant="mono">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-[-0.01em] text-ink md:text-5xl">{meta.title}</h1>
          <p className="mt-4 max-w-3xl text-[17px] leading-8 text-ink-soft">{meta.description}</p>
          <p className="mono mt-4 text-[11px] tracking-[0.16em] text-ink-faint uppercase">
            {dateLabel}
            {" · "}
            {meta.readingTime}
          </p>
        </header>

        {meta.cover ? (
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-md border border-line bg-canvas">
            <Image src={meta.cover} alt={meta.title} fill className="object-cover" priority />
          </div>
        ) : null}

        <div className="mt-10 max-w-3xl">{content}</div>

        <nav className="mt-14 grid gap-4 border-t border-line-subtle pt-8 md:grid-cols-2">
          {adjacent.previous ? (
            <Link
              href={`/blog/${adjacent.previous.slug}`}
              className="group rounded-md border border-line bg-elevated/95 p-4 transition-colors hover:border-accent/45"
            >
              <p className="mono text-[10.5px] tracking-[0.18em] text-ink-faint uppercase">{dictionary.common.previousPost}</p>
              <p className="mt-2 text-ink transition-colors group-hover:text-accent">{adjacent.previous.title}</p>
            </Link>
          ) : (
            <span className="rounded-md border border-line-subtle bg-canvas/40 p-4 mono text-[10.5px] tracking-[0.18em] text-ink-faint uppercase">
              {dictionary.common.noPreviousPost}
            </span>
          )}

          {adjacent.next ? (
            <Link
              href={`/blog/${adjacent.next.slug}`}
              className="group rounded-md border border-line bg-elevated/95 p-4 text-right transition-colors hover:border-accent/45"
            >
              <p className="mono text-[10.5px] tracking-[0.18em] text-ink-faint uppercase">{dictionary.common.nextPost}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-ink transition-colors group-hover:text-accent">
                {adjacent.next.title}
                <ArrowRight className="h-4 w-4" />
              </p>
            </Link>
          ) : (
            <span className="rounded-md border border-line-subtle bg-canvas/40 p-4 text-right mono text-[10.5px] tracking-[0.18em] text-ink-faint uppercase">
              {dictionary.common.noNextPost}
            </span>
          )}
        </nav>
      </Container>
    </article>
  );
}
