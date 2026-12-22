import type { MetadataRoute } from "next";
import { getWriteupTags, getWriteups } from "@/lib/writeups";
import { siteConfig } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const features = siteConfig.features;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...(features.about
      ? [{ url: `${base}/about`, changeFrequency: "monthly" as const, priority: 0.8 }]
      : []),
    ...(features.skills
      ? [{ url: `${base}/skills`, changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...(features.projects
      ? [{ url: `${base}/projects`, changeFrequency: "monthly" as const, priority: 0.8 }]
      : []),
    ...(features.blog
      ? [
          { url: `${base}/writeups`, changeFrequency: "weekly" as const, priority: 0.9 },
          { url: `${base}/writeups/archives`, changeFrequency: "monthly" as const, priority: 0.6 },
          { url: `${base}/writeups/tags`, changeFrequency: "monthly" as const, priority: 0.6 },
        ]
      : []),
    ...(features.competitions
      ? [{ url: `${base}/ctf`, changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...(features.uses
      ? [{ url: `${base}/uses`, changeFrequency: "monthly" as const, priority: 0.6 }]
      : []),
    ...(features.now
      ? [{ url: `${base}/now`, changeFrequency: "monthly" as const, priority: 0.5 }]
      : []),
    ...(features.cv
      ? [{ url: `${base}/cv`, changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...(features.certifications
      ? [{ url: `${base}/certifications`, changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...(features.contact
      ? [{ url: `${base}/contact`, changeFrequency: "yearly" as const, priority: 0.5 }]
      : []),
  ];

  if (!features.blog) return staticRoutes;

  const writeupRoutes: MetadataRoute.Sitemap = getWriteups().map((writeup) => {
    // A malformed frontmatter date must not break the build.
    const parsed = new Date(writeup.date);
    return {
      url: `${base}/writeups/${writeup.slug}`,
      lastModified: Number.isNaN(parsed.getTime()) ? undefined : parsed,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    };
  });

  const tagRoutes: MetadataRoute.Sitemap = getWriteupTags().map((tag) => ({
    url: `${base}/writeups/tags/${tag.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...writeupRoutes, ...tagRoutes];
}
