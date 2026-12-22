"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Rss } from "lucide-react";
import { siteConfig } from "@/config";

/** Tags pinned in the bar, from `siteConfig.blog.featuredTags`. */
const featuredPaths = siteConfig.blog.featuredTags.map((tag) => `/writeups/tags/${tag.slug}`);

const links = [
  { href: "/writeups", label: "All" },
  ...siteConfig.blog.featuredTags.map((tag) => ({
    href: `/writeups/tags/${tag.slug}`,
    label: tag.label,
  })),
  { href: "/writeups/tags", label: "Tags" },
  { href: "/writeups/archives", label: "Archives" },
];

export default function WriteupsNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/writeups" || featuredPaths.includes(href)) return pathname === href;
    if (href === "/writeups/tags") {
      return pathname.startsWith(href) && !featuredPaths.includes(pathname);
    }
    return pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="Blog navigation"
      className="flex flex-wrap items-center gap-2 border-y border-card-border/60 py-3"
    >
      {links.map((link) => {
        const active = isActive(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`text-xs font-mono px-3 py-1.5 rounded-lg border font-bold uppercase tracking-wide transition-colors duration-150 ${
              active
                ? "bg-primary text-white border-primary"
                : "bg-card/45 text-muted border-card-border hover:border-muted hover:text-foreground"
            }`}
          >
            {link.label}
          </Link>
        );
      })}

      {siteConfig.features.rss && (
        <a
          href="/rss.xml"
          className="ml-auto inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border border-card-border bg-card/45 text-muted hover:border-muted hover:text-foreground transition-colors duration-150"
          title="RSS feed"
        >
          <Rss className="h-3.5 w-3.5" />
          <span>RSS</span>
        </a>
      )}
    </nav>
  );
}
