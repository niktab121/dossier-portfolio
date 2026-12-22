import React from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WriteupsNav from "@/components/WriteupsNav";
import { getWriteupArchive } from "@/lib/writeups";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Archives",
  description: "Chronological archive of the articles, grouped by year and month.",
  path: "/writeups/archives",
  rss: true,
});

export default function WriteupArchivesPage() {
  const archive = getWriteupArchive();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 text-left ruled">
      <div className="space-y-8">
        <PageHeader
          refCode="REF-05"
          title="Archives"
          kicker="Chronology of the reports"
          description="History of the articles, grouped by year and month of publication."
        />

        <WriteupsNav />

        {archive.length > 0 ? (
          <div className="space-y-10">
            {archive.map((year) => (
              <section key={year.year} className="space-y-5">
                <div className="flex items-baseline gap-4 border-b border-card-border pb-2">
                  <h2 className="font-serif text-2xl font-semibold text-foreground">
                    {year.year}
                  </h2>
                  <span className="text-[10px] font-mono uppercase text-muted/70">
                    {year.count} article(s)
                  </span>
                </div>

                <div className="space-y-6">
                  {year.months.map((month) => (
                    <div key={month.month} className="space-y-2">
                      <h3 className="text-xs font-mono uppercase tracking-wide text-primary">
                        {month.label}
                      </h3>
                      <ul className="space-y-2">
                        {month.writeups.map((writeup) => (
                          <li key={writeup.slug}>
                            <Link
                              href={`/writeups/${writeup.slug}`}
                              className="dossier-card flex flex-wrap items-center justify-between gap-3 p-3 hover:border-primary/45 transition-colors duration-200"
                            >
                              <span className="font-serif text-sm text-foreground">
                                {writeup.title}
                              </span>
                              <span className="flex items-center gap-2 text-[10px] font-mono text-muted/70">
                                <span>{writeup.category}</span>
                                <span>•</span>
                                <span>{writeup.platform}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">No archived article.</p>
          </div>
        )}
      </div>
    </div>
  );
}
