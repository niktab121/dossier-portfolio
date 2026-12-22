"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon, DiscordIcon } from "@/components/BrandIcons";
import Icon from "@/components/Icon";
import { siteConfig, socialLinks, visibleNavigation } from "@/config";

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getThemeSnapshot = () =>
  document.documentElement.classList.contains("light");

// The server does not know the user's preference: it renders the dark version
// and the client resynchronises right after hydration.
const getServerThemeSnapshot = () => false;

/** Brand icon for a social entry, falling back to the shared icon registry. */
function SocialIcon({ icon }: { icon: string }) {
  const className = "h-4 w-4";
  switch (icon) {
    case "github":
      return <GithubIcon className={className} />;
    case "linkedin":
      return <LinkedinIcon className={className} />;
    case "discord":
      return <DiscordIcon className={className} />;
    default:
      return <Icon name={icon as Parameters<typeof Icon>[0]["name"]} className={className} />;
  }
}

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isLight = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const nextTheme = isLight ? "dark" : "light";
    document.documentElement.classList.toggle("light", nextTheme === "light");
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Storage unavailable (private browsing): the theme still applies to the
      // current session, it just will not be remembered.
    }
  };

  const { author, name, tagline } = siteConfig;

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-6">
      {/* Upper part */}
      <div className="space-y-8">
        {/* Binder punch holes */}
        <div className="flex items-center justify-center gap-8 -mt-1">
          <span className="punch" />
          <span className="punch" />
          <span className="punch" />
        </div>

        {/* Brand identity: dossier cover */}
        <Link href="/" onClick={() => setIsOpen(false)} className="block select-none group">
          <p className="meta-label mb-1">Case file</p>
          <div className="flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-accent transition-transform duration-200 group-hover:scale-110" />
            <div className="flex flex-col">
              <span className="font-serif text-xl font-semibold tracking-tight text-foreground leading-none">
                {name}
              </span>
              <span className="text-[10px] text-accent/80 font-normal leading-tight mt-0.5 font-sans">
                {author.alias ? `${author.alias} :: ` : ""}
                {tagline}
              </span>
            </div>
          </div>
        </Link>

        {/* Navigation list: dossier index */}
        <nav className="flex flex-col gap-1.5">
          <p className="meta-label mb-1">Index</p>
          {visibleNavigation.map((link, index) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/25"
                    : "text-muted hover:bg-card/60 hover:text-foreground border border-transparent"
                }`}
              >
                <span className="text-[9px] font-mono text-muted/60 group-hover:text-accent w-4">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon name={link.icon} className="h-4 w-4" />
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute right-2.5 w-1.5 h-1.5 rounded-sm bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Lower part: case record */}
      <div className="space-y-6 pt-6 border-t border-card-border/60">
        {/* Case status */}
        <div className="border border-card-border/70 bg-card/40 px-3.5 py-2.5 rounded-md space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="meta-label">Status</span>
            <span className="text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-wider">
              OPERATIONAL
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-mono text-muted/70">Template ready</span>
          </div>
        </div>

        {/* Theme switch */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between w-full px-3 py-2.5 rounded-md border border-card-border bg-card/30 hover:bg-card text-muted hover:text-foreground text-xs font-mono transition-all duration-200"
        >
          <span>THEME: {isLight ? "LIGHT" : "DARK"}</span>
          {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5 text-amber-400" />}
        </button>

        {/* Social links: hidden when none are configured */}
        {socialLinks.length > 0 && (
          <div className="flex items-center justify-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-card-border bg-card/30 hover:bg-card text-muted hover:text-foreground transition-all duration-150"
                aria-label={link.name}
              >
                <SocialIcon icon={link.icon} />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop static lateral sidebar */}
      <aside className="hidden md:block fixed left-0 top-0 h-screen w-64 border-r border-card-border bg-card/60 backdrop-blur-md z-30 transition-colors duration-300">
        {sidebarContent}
      </aside>

      {/* Mobile top navigation header */}
      <header className="md:hidden fixed top-0 left-0 w-full h-16 border-b border-card-border bg-background/90 backdrop-blur-md flex items-center justify-between px-4 z-40 transition-colors duration-300">
        <Link href="/" className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-accent" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base font-semibold tracking-tight text-foreground">
              {name}
            </span>
            <span className="text-[9px] text-accent font-mono mt-0.5">{tagline}</span>
          </div>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-card transition-colors duration-200"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile drawer overlay slide in */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            />

            {/* Sidebar drawer sheet */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="md:hidden fixed left-0 top-0 h-screen w-72 bg-card border-r border-card-border z-50 flex flex-col shadow-2xl transition-colors duration-300"
            >
              {/* Header inside drawer */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-card-border bg-background/40">
                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-accent" />
                  <div className="flex flex-col leading-none">
                    <span className="font-serif text-base font-semibold tracking-tight text-foreground">
                      {name}
                    </span>
                    <span className="text-[9px] text-accent font-mono mt-0.5">{tagline}</span>
                  </div>
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-card"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Sidebar drawer content */}
              <div className="flex-1 overflow-y-auto">
                {sidebarContent}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Mobile spacing spacer for flow layout */}
      <div className="h-16 md:hidden w-full block" />
    </>
  );
}
