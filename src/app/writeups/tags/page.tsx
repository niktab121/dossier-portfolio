import React from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WriteupsNav from "@/components/WriteupsNav";
import { getWriteupTags } from "@/lib/writeups";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tags",
  description: "Browse the blog by tag: challenge category, platform and techniques.",
  path: "/writeups/tags",
  rss: true,
});

export default function WriteupTagsPage() {
  const tags = getWriteupTags();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 text-left ruled">
      <div className="space-y-8">
        <PageHeader
          refCode="REF-05"
          title="Tags"
          kicker="Tag index · writeups"
          description="Every tag used in the articles, sorted by number of entries. Each tag links to the matching articles."
        />

        <WriteupsNav />

        {tags.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/writeups/tags/${tag.slug}`}
                className="dossier-card p-4 flex items-center justify-between gap-4 hover:border-primary/45 transition-colors duration-200"
              >
                <span className="font-mono text-sm text-foreground">{tag.tag}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 border border-card-border bg-card rounded text-muted/70">
                  {tag.count}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">No tag available.</p>
          </div>
        )}
      </div>
    </div>
  );
}
