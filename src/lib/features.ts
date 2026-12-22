import { notFound } from "next/navigation";
import { siteConfig } from "@/config";
import type { FeatureFlags } from "@/types/content";

/**
 * Renders a 404 for a page whose feature is disabled in `siteConfig.features`.
 * Call it at the top of the page's server component.
 */
export function requireFeature(feature: keyof FeatureFlags): void {
  if (!siteConfig.features[feature]) notFound();
}
