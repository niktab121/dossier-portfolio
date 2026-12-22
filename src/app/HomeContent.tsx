"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Terminal, FolderGit2, User } from "lucide-react";
import { useState, useEffect } from "react";
import { siteConfig } from "@/config";
import { homeData } from "@/content/home";

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function Typewriter({
  text,
  speed = 46,
  startDelay = 700,
}: {
  text: string;
  speed?: number;
  startDelay?: number;
}) {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [started, count, speed, text.length]);

  return (
    <span>
      {text.slice(0, count)}
      {count < text.length && <span className="caret" />}
    </span>
  );
}

/** Splits "Your Name" so the last word can be italicised in the title. */
function splitName(name: string): { first: string; last?: string } {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return { first: name };
  const last = parts.pop() as string;
  return { first: parts.join(" "), last };
}

export default function Home() {
  const [terminalText, setTerminalText] = useState<string[]>([]);
  const { author, features } = siteConfig;
  const { caseLabel, headline, bio, terminalLines, evidenceMeta, dossierFields } = homeData;
  const { first, last } = splitName(author.name);
  const aliases = [author.alias, author.handle].filter(Boolean);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < terminalLines.length) {
        const nextLine = terminalLines[index];
        if (nextLine !== undefined) {
          setTerminalText((prev) => [...prev, nextLine]);
        }
        index++;
      } else {
        clearInterval(interval);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [terminalLines]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-10rem)] py-12 px-4 sm:px-6 lg:px-8 ruled">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Intro / CTA column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.p
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="meta-label flex items-center gap-2 mb-5"
          >
            <span className="text-primary font-bold">{caseLabel}</span>
            <span className="w-8 h-px bg-card-border" />
            <span className="whitespace-nowrap">{siteConfig.tagline}</span>
          </motion.p>

          <motion.h1
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="font-serif text-[2.15rem] sm:text-[3.1rem] font-semibold tracking-tight mb-5 leading-[1.05]"
          >
            {first}{" "}
            {last && <span className="text-primary italic">{last}</span>}
          </motion.h1>

          {aliases.length > 0 && (
            <motion.p
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              className="font-mono text-[11px] tracking-[0.18em] text-muted mb-4"
            >
              <span className="text-accent">{aliases[0]}</span>
              {aliases.length > 1 && (
                <>
                  <span className="text-muted-dark"> / </span>
                  {aliases[1]}
                </>
              )}
            </motion.p>
          )}

          <motion.p
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="meta-label mb-6"
          >
            <Typewriter text={headline} />
          </motion.p>

          <motion.p
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="text-muted max-w-lg mb-9 font-serif text-[17px] leading-relaxed"
          >
            {bio}
          </motion.p>

          <motion.div
            custom={5}
            variants={fade}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-4"
          >
            {features.projects && (
              <Link
                href="/projects"
                className="flex items-center gap-2 px-6 py-3 rounded-md bg-primary hover:bg-primary/90 text-white font-medium transition-all duration-200 border border-white/10"
              >
                <FolderGit2 className="h-4 w-4 text-white" />
                <span>View projects</span>
              </Link>
            )}
            {features.blog && (
              <Link
                href="/writeups"
                className="flex items-center gap-2 px-6 py-3 rounded-md border border-card-border bg-card/40 hover:bg-card text-foreground hover:text-primary transition-all duration-200"
              >
                <Terminal className="h-4 w-4 text-accent" />
                <span>Read the blog</span>
              </Link>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-5 w-full"
        >
          {/* Evidence photo card */}
          <div className="dossier-card mb-6 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-card-border bg-background/40">
              <span className="meta-label">Evidence #1</span>
              <span className="text-[9px] font-mono text-muted/60">REF-P: 0001</span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-card">
              {author.avatar ? (
                <Image
                  src={author.avatar}
                  alt={`Portrait of ${author.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <User className="h-16 w-16 text-muted-dark" aria-hidden="true" />
                  <p className="meta-label text-center px-6">
                    Add your portrait: author.avatar in src/config/site.ts
                  </p>
                </div>
              )}
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10" />
              <span className="stamp absolute top-3 right-3">Subject</span>
              <span className="scanline" />
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 px-4 py-2 border-t border-card-border font-mono text-[9px] text-muted/70">
              {evidenceMeta.map((m) => (
                <span key={m.label}>
                  <span className="text-muted/40">{m.label}</span> {m.value}
                </span>
              ))}
            </div>
          </div>

          {/* Dossier card */}
          <div className="dossier-card relative overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-card-border bg-background/40">
              <div>
                <p className="meta-label mb-0.5">Information sheet</p>
                <p className="text-[11px] font-mono text-muted/70">EX-0001 · PORTFOLIO</p>
              </div>
              <span className="stamp">Exhibit A</span>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 px-5 py-5 border-b border-card-border/70">
              <div className="col-span-2">
                <p className="meta-label mb-1">Name</p>
                <p className="font-serif text-base font-semibold">{author.name}</p>
              </div>
              <div>
                <p className="meta-label mb-1">Alias</p>
                <p className="font-serif text-base font-semibold">
                  {author.alias ?? "Your Alias"}
                </p>
              </div>
              {dossierFields.map((field) => (
                <div key={field.label}>
                  <p className="meta-label mb-1">{field.label}</p>
                  <p className="font-mono text-xs">{field.value}</p>
                </div>
              ))}
            </div>

            <div className="relative px-5 py-4 font-mono text-[11px] bg-background/30 select-none">
              <div className="flex items-center justify-between mb-2.5">
                <span className="meta-label">Live output</span>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              <div className="h-40 overflow-y-auto space-y-1.5">
                {terminalText.map((line, i) => {
                  if (!line) return null;
                  const isCommand = line.startsWith("$");
                  const isStatus = line.startsWith("STATUS:");
                  return (
                    <div
                      key={i}
                      className={
                        isCommand
                          ? "text-primary font-bold"
                          : isStatus
                          ? "text-accent font-semibold animate-pulse mt-4"
                          : "text-foreground/85"
                      }
                    >
                      {line}
                    </div>
                  );
                })}
                <div className="flex items-center gap-1.5 text-foreground animate-pulse">
                  <span className="inline-block w-1.5 h-3 bg-primary" />
                </div>
              </div>
              <span className="scanline" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
