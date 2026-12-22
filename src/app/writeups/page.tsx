import React from "react";
import WriteupsList from "@/components/WriteupsList";
import WriteupsNav from "@/components/WriteupsNav";
import PageHeader from "@/components/PageHeader";
import { getWriteups } from "@/lib/writeups";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Writeups",
  description:
    "Articles, notes and writeups published on the blog: methodologies, tools and conclusions.",
  path: "/writeups",
  rss: true,
});

export default function WriteupsPage() {
  const writeups = getWriteups();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 text-left ruled">
      <div className="space-y-8">
        <PageHeader
          refCode="REF-05"
          title="Writeups"
          kicker="Solutions · investigations · archives"
          description="Detailed analyses of challenges, documented solutions and ongoing research. Each article describes the methodology, the tools used and the conclusions drawn."
        />

        <WriteupsNav />

        <WriteupsList writeups={writeups} />
      </div>
    </div>
  );
}
