import type { SiteConfig } from "@/types/content";

/**
 * Resolves the canonical site URL, used by `metadataBase`, the sitemap and
 * robots.txt.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL - set it as soon as a domain is connected;
 *  2. VERCEL_PROJECT_PRODUCTION_URL - provided automatically by Vercel;
 *  3. a local placeholder, so the build never fails.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelHost) return `https://${vercelHost}`;

  return "https://example.com";
}

/**
 * Global site configuration.
 *
 * This is the first file to edit after cloning the template: it drives the
 * sidebar brand, page titles, SEO metadata, the Open Graph image, the RSS feed
 * and the contact form.
 */
export const siteConfig: SiteConfig = {
  name: "Dossier Portfolio",
  tagline: "Portfolio & Blog Template",
  title: "Dossier Portfolio - Personal Portfolio & Blog Template",
  description:
    "A configurable Next.js portfolio and Markdown blog template with a dossier-inspired design.",
  url: resolveSiteUrl(),
  lang: "en",
  author: {
    name: "Your Name",
    // alias: "Your Alias",
    // handle: "your-handle",
    email: "you@example.com",
    // avatar: "/avatar.png",
    bio: "Your Biography",
  },
  seo: {
    keywords: [
      "portfolio",
      "blog",
      "personal website",
      "developer portfolio",
      "next.js",
      "markdown",
    ],
    locale: "en_US",
    twitterCard: "summary_large_image",
  },
  contact: {
    // Falls back to the CONTACT_TO_EMAIL environment variable.
    // toEmail: "you@example.com",
    showForm: true,
  },
  blog: {
    // Tags pinned in the writeups navigation bar, e.g.
    // [{ slug: "forensics", label: "Forensics" }]
    featuredTags: [],
  },
  features: {
    about: true,
    skills: true,
    projects: true,
    blog: true,
    competitions: true,
    uses: true,
    now: true,
    cv: true,
    certifications: true,
    contact: true,
    rss: true,
    terrainBackground: true,
  },
  // cvFile: "/cv.pdf",
};
