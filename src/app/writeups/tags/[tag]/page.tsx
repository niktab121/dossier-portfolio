import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import WriteupsList from "@/components/WriteupsList";
import WriteupsNav from "@/components/WriteupsNav";
import { getWriteupTags, getWriteupsByTag } from "@/lib/writeups";
import { pageMetadata } from "@/lib/metadata";

type Params = Promise<{ tag: string }>;

interface TagPageProps {
  params: Params;
}

export function generateStaticParams() {
  return getWriteupTags().map((tag) => ({ tag: tag.slug }));
}

export async function generateMetadata({ params }: TagPageProps) {
  const { tag } = await params;
  const summary = getWriteupTags().find((entry) => entry.slug === tag);

  if (!summary) {
    return { title: "Tag not found" };
  }

  return pageMetadata({
    title: `Writeups: ${summary.tag}`,
    description: `${summary.count} article(s) tagged "${summary.tag}".`,
    path: `/writeups/tags/${summary.slug}`,
    rss: true,
  });
}

export default async function WriteupTagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const summary = getWriteupTags().find((entry) => entry.slug === tag);
  const writeups = getWriteupsByTag(tag);

  if (!summary || writeups.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 text-left ruled">
      <div className="space-y-8">
        <PageHeader
          refCode="REF-05"
          title={summary.tag}
          kicker={`Tag · ${summary.count} article(s)`}
          description={`Articles associated with the tag "${summary.tag}".`}
        />

        <WriteupsNav />

        <Link
          href="/writeups/tags"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground font-mono transition-colors"
        >
          <ArrowLeft className="h-4 w-4 text-primary" />
          <span>All tags</span>
        </Link>

        <WriteupsList writeups={writeups} />
      </div>
    </div>
  );
}
