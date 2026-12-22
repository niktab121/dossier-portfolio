import { getWriteups } from "@/lib/writeups";
import { siteConfig } from "@/config";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return new Date(0).toUTCString();
  }
  return parsed.toUTCString();
}

export async function GET() {
  if (!siteConfig.features.rss) {
    return new Response(null, { status: 404 });
  }

  const writeups = [...getWriteups()].sort((a, b) => b.date.localeCompare(a.date));
  const feedUrl = `${siteConfig.url}/rss.xml`;
  const lastBuildDate = writeups[0] ? toRfc822(writeups[0].date) : new Date(0).toUTCString();

  const items = writeups
    .map((writeup) => {
      const link = `${siteConfig.url}/writeups/${writeup.slug}`;
      const categories = [...new Set([writeup.category, writeup.platform, ...writeup.tags])]
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(writeup.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${toRfc822(writeup.date)}</pubDate>`,
        `      <description>${escapeXml(writeup.excerpt)}</description>`,
        categories,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} | Blog</title>
    <link>${escapeXml(siteConfig.url)}/writeups</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>${escapeXml(siteConfig.seo.locale.replace("_", "-"))}</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
