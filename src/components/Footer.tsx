import React from "react";
import { Heart } from "lucide-react";
import { siteConfig } from "@/config";

export default function Footer() {
  const { author, name, tagline } = siteConfig;
  const identity = [author.alias, author.handle].filter(Boolean).join(" / ");

  return (
    <footer className="border-t border-card-border bg-background/40 py-6 transition-colors duration-300 z-10 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row text-center md:text-left">
          <div className="flex items-center gap-3">
            <span className="stamp hidden sm:inline-flex">CLOSED</span>
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} {author.name}
              {identity ? ` (${identity})` : ""}. All rights reserved.
            </p>
          </div>
          <p className="text-[10px] text-muted/60 flex items-center justify-center gap-1.5 font-mono">
            <span>Built with</span>
            <Heart className="h-2.5 w-2.5 text-primary fill-primary" />
            <span>
              {name} · {tagline}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
