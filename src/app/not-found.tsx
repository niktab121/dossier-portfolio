import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The requested page does not exist or has been moved. Go back to the main page to continue.",
};

const routes = [
  { href: "/", refCode: "01", label: "Home" },
  ...(siteConfig.features.projects
    ? [{ href: "/projects", refCode: "04", label: "Projects" }]
    : []),
  ...(siteConfig.features.blog
    ? [{ href: "/writeups", refCode: "05", label: "Writeups" }]
    : []),
  ...(siteConfig.features.contact
    ? [{ href: "/contact", refCode: "11", label: "Contact" }]
    : []),
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-404"
          title="Page not found"
          kicker="Unlisted item"
          description="The requested address does not match any page. It may have been moved, renamed, or never existed."
        />

        <div className="dossier-card p-6 sm:p-8 relative overflow-hidden">
          <span className="stamp absolute top-5 right-5">No follow-up</span>

          <p className="font-mono text-6xl sm:text-7xl font-bold tracking-tight text-primary/90">
            404
          </p>

          <p className="meta-label mt-3">Status: no matching entry</p>

          <p className="text-muted/90 text-sm leading-relaxed mt-5 max-w-xl">
            Start again from an existing page. The full index stays available from
            the side navigation.
          </p>

          <div className="mt-8 grid gap-2 sm:grid-cols-2">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group flex items-center gap-3 rounded-md border border-card-border bg-background/40 px-3 py-2.5 transition-colors duration-200 hover:border-primary/40 hover:bg-card"
              >
                <span className="font-mono text-[9px] text-muted/60 w-5">
                  {route.refCode}
                </span>
                <span className="text-sm text-foreground/90 group-hover:text-foreground">
                  {route.label}
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent transition-colors duration-200 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
