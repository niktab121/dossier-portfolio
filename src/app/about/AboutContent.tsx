"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Icon from "@/components/Icon";
import { siteConfig } from "@/config";
import { aboutData } from "@/content/about";
import type { TimelineEntry } from "@/types/content";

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

/** Card listing dated entries, or a hint when the list is empty. */
function TimelineCard({
  title,
  icon,
  entries,
  accent,
  emptyHint,
}: {
  title: string;
  icon: "graduation" | "briefcase";
  entries: TimelineEntry[];
  accent: "primary" | "accent";
  emptyHint: string;
}) {
  const accentText = accent === "primary" ? "text-primary" : "text-accent";
  return (
    <div className="dossier-card p-6 space-y-4">
      <h2 className={`text-lg font-bold flex items-center gap-2 ${accentText}`}>
        <Icon name={icon} className="h-5 w-5" />
        <span>{title}</span>
      </h2>
      {entries.length > 0 ? (
        <div className={`border-l pl-4 space-y-4 ${accent === "primary" ? "border-primary/25" : "border-accent/25"}`}>
          {entries.map((entry) => (
            <div key={`${entry.period}-${entry.title}`}>
              <p className={`text-xs font-mono font-bold ${accentText}`}>{entry.period}</p>
              <h3 className="font-serif text-lg font-semibold text-foreground">{entry.title}</h3>
              <p className="text-xs text-muted">
                {entry.org}
                {entry.location ? ` · ${entry.location}` : ""}
              </p>
              {entry.description && (
                <p className="text-sm text-muted/80 mt-1">{entry.description}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-muted/70 font-mono border border-dashed border-card-border rounded-md px-4 py-6">
          {emptyHint}
        </p>
      )}
    </div>
  );
}

export default function About() {
  const { author, features } = siteConfig;
  const { biography, focusAreas, education, experience, featuredProject, certificationsNote } =
    aboutData;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-12"
      >
        {/* Biography */}
        <motion.section variants={itemVariants} className="text-left">
          <PageHeader
            refCode="REF-02"
            title="About"
            kicker="Identity notice and background"
            description={`${author.name}: ${biography}`}
          />
        </motion.section>

        {/* Focus areas */}
        {focusAreas.length > 0 && (
          <motion.section variants={itemVariants} className="text-left">
            <div className="dossier-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-card-border pb-3 gap-4 flex-wrap">
                <h2 className="text-lg font-bold flex items-center gap-2 text-primary">
                  <Icon name="crosshair" className="h-5 w-5" />
                  <span>Focus</span>
                </h2>
                <span className="meta-label">What I do</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {focusAreas.map((area) => (
                  <div key={area.label} className="space-y-1.5">
                    <p className="meta-label text-accent">{area.label}</p>
                    <p className="text-xs text-muted/90 leading-relaxed">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Education & experience */}
        <motion.section
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
        >
          <TimelineCard
            title="Education"
            icon="graduation"
            entries={education}
            accent="primary"
            emptyHint="No education entries yet. Add yours in src/content/about.ts."
          />
          <TimelineCard
            title="Experience"
            icon="briefcase"
            entries={experience}
            accent="accent"
            emptyHint="No experience entries yet. Add yours in src/content/about.ts."
          />
        </motion.section>

        {/* Featured project */}
        {featuredProject && (
          <motion.section
            variants={itemVariants}
            className="dossier-card p-6 text-left space-y-6 relative overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-card-border pb-3 gap-4 flex-wrap">
              <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
                <Icon name="shield-alert" className="h-5 w-5" />
                <span>{featuredProject.title}</span>
              </h2>
              <span className="stamp">{featuredProject.stamp}</span>
            </div>
            <p className="text-sm text-muted/90 leading-relaxed max-w-2xl">
              {featuredProject.description}
            </p>
          </motion.section>
        )}

        {/* Certifications summary */}
        {certificationsNote && (
          <motion.section
            variants={itemVariants}
            className="dossier-card p-6 text-left space-y-4"
          >
            <div className="flex items-center justify-between border-b border-card-border pb-3 gap-4 flex-wrap">
              <h2 className="font-serif text-xl font-semibold flex items-center gap-2 text-primary">
                <Icon name="shield-check" className="h-5 w-5" />
                <span>Certifications</span>
              </h2>
            </div>
            <p className="text-sm text-muted/90 leading-relaxed max-w-2xl">
              {certificationsNote}
            </p>
            <div className="flex flex-wrap gap-4">
              {features.certifications && (
                <Link
                  href="/certifications"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  Open the certifications page
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
              {features.cv && (
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  Resume and achievements
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </motion.section>
        )}
      </motion.div>
    </div>
  );
}
