"use client";

import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import Icon from "@/components/Icon";
import { skillGroups } from "@/content/skills";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function Skills() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-03"
          title="Skills"
          kicker="Methods and technologies"
          description="The skills you bring, grouped by area. Add your own groups in src/content/skills.ts."
        />

        {skillGroups.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {skillGroups.map((group, index) => (
              <SpotlightCard
                key={group.title}
                delay={index * 0.08}
                className={`dossier-card p-6 transition-all duration-200 hover:shadow-lg ${group.color ?? ""}`}
              >
                <span className="absolute top-3 right-4 meta-label text-muted/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-3 border-b border-card-border pb-3 mb-4">
                  <Icon name={group.icon} className="h-5 w-5 text-accent" />
                  <h2 className="font-serif text-lg font-semibold text-foreground">
                    {group.title}
                  </h2>
                </div>
                <ul className="space-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-xs text-muted/95 flex items-start gap-2 leading-relaxed"
                    >
                      <span className="text-primary mt-1 font-mono">&gt;</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">
              No skill groups yet. Add yours in src/content/skills.ts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
