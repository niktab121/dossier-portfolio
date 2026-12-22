"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarClock, Trophy, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import { siteConfig } from "@/config";
import {
  competitionResults,
  competitionUpcoming,
  competitionsLastUpdated,
} from "@/content/competitions";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Ctf() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-06"
          title="Competitions"
          kicker="Contests and rankings"
          description="The competitions you took part in, with your team and rank. Add yours in src/content/competitions.ts."
        />

        <div className="flex flex-wrap items-center gap-3">
          {competitionsLastUpdated && (
            <span className="meta-label">Updated: {competitionsLastUpdated}</span>
          )}
          <span className="stamp" style={{ color: "var(--success)", borderColor: "var(--success)" }}>
            {competitionResults.length} result{competitionResults.length === 1 ? "" : "s"}
          </span>
        </div>

        {competitionResults.length > 0 || competitionUpcoming.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {competitionResults.map((result, index) => (
              <motion.div key={`${result.event}-${result.rank}`} variants={itemVariants}>
                <SpotlightCard className="dossier-card h-full p-6" delay={index * 0.08}>
                  <div className="flex items-start justify-between gap-4 border-b border-card-border pb-3 mb-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <Trophy className="h-5 w-5 text-accent" />
                      <div>
                        <h2 className="font-serif text-lg font-semibold text-foreground leading-tight">
                          {result.event}
                        </h2>
                        <p className="meta-label mt-1">{result.edition}</p>
                      </div>
                    </div>
                    <span className="stamp">{result.date}</span>
                  </div>

                  <div className="flex items-end gap-4">
                    <p className="font-serif text-5xl font-semibold leading-none text-accent">
                      {result.rank}
                    </p>
                    {result.team && (
                      <div className="pb-1">
                        <p className="meta-label">{result.solo ? "Nickname" : "Team"}</p>
                        <p className="font-mono text-sm text-foreground">{result.team}</p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-muted/80 leading-relaxed mt-4">{result.note}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className="stamp text-[0.6rem]"
                      style={{ color: "var(--success)", borderColor: "var(--success)" }}
                    >
                      {result.status}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}

            {competitionUpcoming.map((entry, index) => (
              <motion.div key={`${entry.event}-${entry.date}`} variants={itemVariants}>
                <SpotlightCard
                  className="dossier-card h-full p-6 border-amber-500/20 hover:border-amber-500/40"
                  delay={(competitionResults.length + index) * 0.08}
                >
                  <div className="flex items-start justify-between gap-4 border-b border-card-border pb-3 mb-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <CalendarClock className="h-5 w-5 text-amber-500" />
                      <div>
                        <h2 className="font-serif text-lg font-semibold text-foreground leading-tight">
                          {entry.event}
                        </h2>
                        <p className="meta-label mt-1">{entry.edition}</p>
                      </div>
                    </div>
                    <span className="stamp text-amber-600 border-amber-500/40">{entry.date}</span>
                  </div>

                  <div className="flex items-end gap-4">
                    <p className="font-serif text-3xl font-semibold leading-none text-muted">
                      Upcoming
                    </p>
                    {entry.team && (
                      <div className="pb-1">
                        <p className="meta-label">Team</p>
                        <p className="font-mono text-sm text-foreground">{entry.team}</p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-muted/80 leading-relaxed mt-4">{entry.note}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">
              No competition results yet. Add yours in src/content/competitions.ts.
            </p>
          </div>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants}>
            <SpotlightCard className="dossier-card p-6">
              <div className="flex items-center justify-between border-b border-card-border pb-3 mb-4 gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-accent" />
                  <h2 className="font-serif text-lg font-semibold text-foreground">
                    How this page works
                  </h2>
                </div>
                <span className="meta-label">Rule</span>
              </div>
              <p className="text-xs text-muted/80 leading-relaxed max-w-2xl">
                Each competition is one entry in <code>src/content/competitions.ts</code>:
                event, edition, team or nickname, rank, date and a short note. Upcoming
                events are listed separately until official results are published.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                {siteConfig.features.blog && (
                  <Link
                    href="/writeups"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    Writeups
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
                {siteConfig.features.cv && (
                  <Link
                    href="/cv"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    Resume
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
