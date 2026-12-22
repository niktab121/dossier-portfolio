import type { Metadata } from "next";
import { siteConfig } from "@/config";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Canonical path, e.g. "/about". */
  path: string;
  /** Add the RSS alternate link (blog pages only). */
  rss?: boolean;
}

/**
 * Builds page metadata from the site configuration so that every page shares
 * the same branding, canonical URL and Open Graph conventions.
 */
export function pageMetadata({
  title,
  description,
  path,
  rss = false,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(rss && siteConfig.features.rss
        ? { types: { "application/rss+xml": "/rss.xml" } }
        : {}),
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
    },
  };
}
