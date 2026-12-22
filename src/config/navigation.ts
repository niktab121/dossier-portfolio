import type { NavItem } from "@/types/content";
import { siteConfig } from "./site";

/**
 * Sidebar navigation.
 *
 * `feature` ties an entry to a flag in `siteConfig.features`: disabling the
 * feature removes the link, the page (404), the sitemap entry and any related
 * home page call-to-action in one move.
 */
export const navigation: NavItem[] = [
  { label: "Home", href: "/", icon: "terminal" },
  { label: "About", href: "/about", icon: "user", feature: "about" },
  { label: "Skills", href: "/skills", icon: "shield", feature: "skills" },
  { label: "Projects", href: "/projects", icon: "folder", feature: "projects" },
  { label: "Writeups", href: "/writeups", icon: "book", feature: "blog" },
  { label: "Competitions", href: "/ctf", icon: "trophy", feature: "competitions" },
  { label: "Uses", href: "/uses", icon: "wrench", feature: "uses" },
  { label: "Now", href: "/now", icon: "activity", feature: "now" },
  { label: "Resume", href: "/cv", icon: "file", feature: "cv" },
  { label: "Certifications", href: "/certifications", icon: "award", feature: "certifications" },
  { label: "Contact", href: "/contact", icon: "mail", feature: "contact" },
];

/** Navigation entries whose feature is enabled. */
export const visibleNavigation: NavItem[] = navigation.filter(
  (item) => !item.feature || siteConfig.features[item.feature]
);

/** True when a page feature is enabled. */
export function isFeatureEnabled(feature: keyof typeof siteConfig.features): boolean {
  return siteConfig.features[feature];
}
