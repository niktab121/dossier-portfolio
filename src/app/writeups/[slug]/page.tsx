import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Folder, Tag } from "lucide-react";
import {
  extractTableOfContents,
  getRelatedWriteups,
  getWriteupBySlug,
  getWriteups,
  renderWriteupMarkdown,
  slugifyTag,
  type Writeup,
} from "@/lib/writeups";
import { siteConfig } from "@/config";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import WriteupToc from "@/components/WriteupToc";

type Params = Promise<{ slug: string }>;

interface WriteupDetailPageProps {
  params: Params;
}

function getWriteupDescription(writeup: Writeup): string {
  return (
    writeup.excerpt ||
    `Article about ${writeup.title} (${writeup.category}, ${writeup.platform}) on ${siteConfig.name}.`
  );
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty.toLowerCase()) {
    case "easy":
    case "beginner":
      return "border-emerald-500/20 bg-emerald-500/5 text-emerald-500";
    case "medium":
    case "intermediate":
      return "border-amber-500/20 bg-amber-500/5 text-amber-500";
    case "hard":
    case "advanced":
      return "border-rose-500/20 bg-rose-500/5 text-rose-500";
    default:
      return "border-card-border bg-card text-muted";
  }
}

function getCategoryColor(category: string) {
  switch (category.toLowerCase()) {
    case "guide":
    case "documentation":
      return "border-accent/20 bg-accent/5 text-accent";
    case "showcase":
      return "border-sky-500/20 bg-sky-500/5 text-sky-500";
    case "forensics":
      return "border-primary/20 bg-primary/5 text-primary";
    default:
      return "border-card-border bg-card text-muted";
  }
}

export async function generateStaticParams() {
  return getWriteups().map((writeup) => ({
    slug: writeup.slug,
  }));
}

export async function generateMetadata({ params }: WriteupDetailPageProps) {
  const { slug } = await params;
  const writeup = getWriteupBySlug(slug);
  if (!writeup) {
    return {
      title: "Article not found",
    };
  }
  const description = getWriteupDescription(writeup);

  return {
    title: writeup.title,
    description,
    alternates: { canonical: `/writeups/${writeup.slug}` },
    openGraph: {
      type: "article",
      title: `${writeup.title} | ${siteConfig.name}`,
      description,
      url: `/writeups/${writeup.slug}`,
      publishedTime: writeup.date,
      tags: [...new Set([writeup.category, writeup.platform, ...writeup.tags, ...writeup.tools])],
    },
  };
}

export default async function WriteupDetailPage({ params }: WriteupDetailPageProps) {
  const { slug } = await params;
  const writeup = getWriteupBySlug(slug);

  if (!writeup) {
    notFound();
  }

  const htmlContent = await renderWriteupMarkdown(writeup.content);
  const tocEntries = extractTableOfContents(htmlContent);
  const relatedWriteups = getRelatedWriteups(writeup);

  const pagePath = `/writeups/${writeup.slug}`;
  const pageUrl = `${siteConfig.url}${pagePath}`;
  const description = getWriteupDescription(writeup);
  const author = {
    "@type": "Person",
    name: siteConfig.author.name,
    ...(siteConfig.author.alias ? { alternateName: siteConfig.author.alias } : {}),
    url: siteConfig.url,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: writeup.title,
        description,
        datePublished: writeup.date,
        dateModified: writeup.date,
        inLanguage: siteConfig.lang,
        url: pageUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        articleSection: writeup.category,
        keywords: [
          ...new Set([writeup.category, writeup.platform, ...writeup.tags, ...writeup.tools]),
        ].join(", "),
        author,
        publisher: author,
        isPartOf: {
          "@type": "Blog",
          "@id": `${siteConfig.url}/writeups`,
          name: `${siteConfig.name} | Blog`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Writeups", item: `${siteConfig.url}/writeups` },
          { "@type": "ListItem", position: 3, name: writeup.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 text-left">
      <div className="space-y-8">
        {/* Back link */}
        <Link
          href="/writeups"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground font-mono transition-colors"
        >
          <ArrowLeft className="h-4 w-4 text-primary" />
          <span>Back to the blog</span>
        </Link>

        {/* Header section */}
        <header className="space-y-4 border-b border-card-border pb-6 relative">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`text-xs font-mono px-2.5 py-0.5 border rounded uppercase font-bold ${getCategoryColor(writeup.category)}`}>
              {writeup.category}
            </span>
            <span className={`text-xs font-mono px-2.5 py-0.5 border rounded uppercase font-bold ${getDifficultyColor(writeup.difficulty)}`}>
              {writeup.difficulty}
            </span>
            <span className="stamp ml-auto">{writeup.status}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-tight text-foreground">
            {writeup.title}
          </h1>

          <div className="flex flex-wrap gap-4 text-xs font-mono text-muted/70 pt-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{writeup.date}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Folder className="h-3.5 w-3.5 text-primary" />
              <span>Platform: {writeup.platform}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{writeup.readingMinutes} min read</span>
            </div>
          </div>

          {/* Tags */}
          {writeup.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-4">
              <Tag className="h-3.5 w-3.5 text-muted/60" />
              {writeup.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/writeups/tags/${slugifyTag(tag)}`}
                  className="text-xs font-mono border border-card-border bg-card/40 px-2.5 py-1 rounded text-muted/90 hover:border-primary/45 hover:text-primary transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}

          {/* Tools list */}
          {writeup.tools.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-4">
              {writeup.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono border border-card-border bg-card/60 px-2.5 py-1 rounded text-muted/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Content + table of contents */}
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-start lg:gap-10">
          <div className="min-w-0 space-y-6">
            {tocEntries.length > 0 && (
              <details className="dossier-card bg-card/20 p-4 lg:hidden">
                <summary className="cursor-pointer select-none text-xs font-mono uppercase tracking-wide text-muted">
                  Contents
                </summary>
                <div className="mt-4">
                  <WriteupToc entries={tocEntries} />
                </div>
              </details>
            )}

            <MarkdownRenderer content={writeup.content} />
          </div>

          {tocEntries.length > 0 && (
            <aside className="hidden lg:sticky lg:top-8 lg:block">
              <WriteupToc entries={tocEntries} />
            </aside>
          )}
        </div>

        {/* Related articles */}
        {relatedWriteups.length > 0 && (
          <section className="space-y-4 border-t border-card-border pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Related articles
              </h2>
              <Link
                href="/writeups"
                className="text-xs font-mono text-primary hover:underline"
              >
                All articles &rarr;
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {relatedWriteups.map((related) => (
                <Link
                  key={related.slug}
                  href={`/writeups/${related.slug}`}
                  className="dossier-card p-5 hover:border-primary/45 transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-muted/70">
                      <span className="text-primary font-bold">{related.platform}</span>
                      <span>{related.date}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
                      {related.title}
                    </h3>
                    <p className="text-xs text-muted/80 leading-relaxed line-clamp-3">
                      {related.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-card-border/50">
                    <span className={`text-[10px] font-mono px-2 py-0.5 border rounded uppercase font-bold ${getCategoryColor(related.category)}`}>
                      {related.category}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 border rounded uppercase font-bold ${getDifficultyColor(related.difficulty)}`}>
                      {related.difficulty}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
