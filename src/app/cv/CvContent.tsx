"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import Icon from "@/components/Icon";
import { siteConfig } from "@/config";
import { cvData } from "@/content/cv";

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

/** Section card header with an index number. */
function SectionHeader({
  icon,
  title,
  index,
}: {
  icon: Parameters<typeof Icon>[0]["name"];
  title: string;
  index: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-card-border pb-3 mb-5 gap-4 flex-wrap">
      <div className="flex items-center gap-3">
        <Icon name={icon} className="h-5 w-5 text-accent" />
        <h2 className="font-serif text-xl font-semibold text-foreground">{title}</h2>
      </div>
      <span className="meta-label">{index}</span>
    </div>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs text-muted/70 font-mono border border-dashed border-card-border rounded-md px-4 py-6">
      {children}
    </p>
  );
}

export default function Cv() {
  const { author, features } = siteConfig;
  const {
    headerStamps,
    experience,
    education,
    certifications,
    skillGroups,
    projectLinks,
    ctfStats,
    ctfCategories,
  } = cvData;

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-09"
          title="Resume"
          kicker="Curriculum vitæ and achievements"
          description={`Education, experience, certifications and competition results for ${author.name}. Edit everything in src/content/cv.ts.`}
        />

        {headerStamps.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {headerStamps.map((stamp) => (
              <span key={stamp} className="stamp inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3" />
                {stamp}
              </span>
            ))}
          </div>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Experience */}
          <motion.div variants={itemVariants}>
            <SpotlightCard className="dossier-card h-full p-6">
              <SectionHeader icon="briefcase" title="Experience" index="01" />
              {experience.length > 0 ? (
                <div className="space-y-6">
                  {experience.map((item) => (
                    <div
                      key={`${item.period}-${item.title}`}
                      className="border-l border-card-border pl-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono text-primary font-bold">
                          {item.period}
                        </span>
                        {item.location && (
                          <span className="meta-label text-muted/50">{item.location}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">{item.org}</p>
                      </div>
                      {item.description && (
                        <p className="text-xs text-muted/80 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState>No experience entries yet. Add yours in src/content/cv.ts.</EmptyState>
              )}
            </SpotlightCard>
          </motion.div>

          {/* Education + certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <SpotlightCard className="dossier-card h-full p-6">
                <SectionHeader icon="graduation" title="Education" index="02" />
                {education ? (
                  <>
                    <p className="text-xs font-mono text-primary font-bold">
                      {education.period}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-foreground mt-1">
                      {education.degree}
                    </h3>
                    <p className="text-xs text-muted">{education.school}</p>
                    {education.description && (
                      <p className="text-sm text-muted/80 mt-3 leading-relaxed">
                        {education.description}
                      </p>
                    )}
                    {education.thesis && (
                      <div className="mt-4 pt-4 border-t border-card-border">
                        <p className="meta-label mb-1">Final project</p>
                        <p className="text-sm font-bold text-foreground">
                          {education.thesis.title}
                        </p>
                        <p className="text-xs text-muted/80 mt-1 leading-relaxed">
                          {education.thesis.description}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <EmptyState>
                    No education entry yet. Add yours in src/content/cv.ts.
                  </EmptyState>
                )}
              </SpotlightCard>
            </motion.div>

            <motion.div variants={itemVariants}>
              <SpotlightCard className="dossier-card h-full p-6">
                <SectionHeader icon="shield-check" title="Certifications" index="03" />
                {certifications.length > 0 ? (
                  <ul className="space-y-4">
                    {certifications.map((cert) => (
                      <li key={cert.name} className="space-y-1">
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <p className="text-sm font-bold text-foreground">
                            <span className="font-mono text-accent">{cert.name}</span>
                            <span className="text-muted/70 font-normal">: {cert.full}</span>
                          </p>
                          <span
                            className="stamp"
                            style={
                              cert.active
                                ? { color: "var(--success)", borderColor: "var(--success)" }
                                : undefined
                            }
                          >
                            {cert.status}
                          </span>
                        </div>
                        <p className="text-xs text-muted/80 leading-relaxed">{cert.note}</p>
                        {cert.href && (
                          <a
                            href={cert.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                          >
                            Verify
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState>
                    No certifications yet. Add yours in src/content/cv.ts.
                  </EmptyState>
                )}
                {features.certifications && (
                  <Link
                    href="/certifications"
                    className="inline-flex items-center gap-1 mt-4 text-xs text-primary hover:underline"
                  >
                    Open the certifications page
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Competition statistics (optional) */}
          {ctfStats && (
            <motion.div variants={itemVariants}>
              <SpotlightCard className="dossier-card h-full p-6">
                <SectionHeader icon="trophy" title="Competitions" index="04" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="border border-card-border bg-background/40 rounded-md p-3">
                    <p className="font-serif text-2xl font-semibold text-primary">
                      {ctfStats.totalWriteups}
                    </p>
                    <p className="meta-label mt-1">Writeups</p>
                  </div>
                  {ctfStats.platforms.map((platform) => (
                    <div
                      key={platform.platform}
                      className="border border-card-border bg-background/40 rounded-md p-3"
                    >
                      <p className="font-serif text-2xl font-semibold text-foreground">
                        {platform.writeups}
                      </p>
                      <p className="meta-label mt-1">{platform.platform}</p>
                    </div>
                  ))}
                </div>
                {ctfCategories && ctfCategories.length > 0 && (
                  <div className="mt-5 border-t border-card-border pt-4">
                    <p className="meta-label mb-3">By category</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2">
                      {ctfCategories.map((item) => (
                        <div
                          key={item.category}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-muted/80">{item.category}</span>
                          <span className="font-mono text-foreground/90">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          )}

          {/* Highlighted projects */}
          <motion.div variants={itemVariants}>
            <SpotlightCard className="dossier-card h-full p-6">
              <SectionHeader icon="folder" title="Highlighted projects" index="05" />
              {projectLinks.length > 0 ? (
                <ul className="divide-y divide-card-border">
                  {projectLinks.map((project) => (
                    <li key={project.name}>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 py-2.5 group"
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span className="font-serif text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {project.name}
                          </span>
                          <span className="text-xs text-muted/70 truncate">
                            {project.type}
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted/50 group-hover:text-primary flex-shrink-0 transition-colors" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState>
                  No project links yet. Add yours in src/content/cv.ts.
                </EmptyState>
              )}
            </SpotlightCard>
          </motion.div>

          {/* Key skills */}
          <motion.div variants={itemVariants}>
            <SpotlightCard className="dossier-card h-full p-6">
              <SectionHeader icon="code" title="Key skills" index="06" />
              {skillGroups.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {skillGroups.map((group) => (
                    <div key={group.title} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Icon name={group.icon} className="h-4 w-4 text-accent" />
                        <h3 className="text-xs font-bold text-foreground">{group.title}</h3>
                      </div>
                      <ul className="space-y-1">
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="text-xs font-mono text-muted/80 flex items-start gap-2"
                          >
                            <span className="text-primary mt-0.5">&gt;</span>
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState>No skill groups yet. Add yours in src/content/cv.ts.</EmptyState>
              )}
            </SpotlightCard>
          </motion.div>
        </motion.div>

        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs text-muted/60 leading-relaxed max-w-2xl flex items-start gap-2">
            <Mail className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
            <span>
              For a job, an internship or a collaboration, the{" "}
              {features.contact ? (
                <Link href="/contact" className="text-primary hover:underline">
                  contact form
                </Link>
              ) : (
                "contact page"
              )}{" "}
              stays the preferred channel.
            </span>
          </p>
          {author.email && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted border border-card-border bg-background px-2.5 py-1.5 rounded">
              <Mail className="h-3.5 w-3.5" />
              <span>{author.email}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
