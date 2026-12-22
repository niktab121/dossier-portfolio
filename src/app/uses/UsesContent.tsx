"use client";

import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import Icon from "@/components/Icon";
import { toolGroups, usesLastUpdated } from "@/content/uses";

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

export default function Uses() {
  const toolCount = toolGroups.reduce((total, group) => total + group.tools.length, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-07"
          title="Uses"
          kicker="Hardware and software inventory"
          description="The tools you actually use. Add your own groups in src/content/uses.ts."
        />

        {(usesLastUpdated || toolCount > 0) && (
          <div className="flex flex-wrap items-center gap-3">
            {usesLastUpdated && (
              <span className="meta-label">Updated: {usesLastUpdated}</span>
            )}
            {toolCount > 0 && (
              <span className="stamp">
                {toolCount} tool{toolCount > 1 ? "s" : ""}
              </span>
            )}
          </div>
        )}

        {toolGroups.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {toolGroups.map((group, index) => (
              <motion.div
                key={group.title}
                variants={itemVariants}
                className={index === toolGroups.length - 1 && toolGroups.length % 2 === 1 ? "md:col-span-2" : undefined}
              >
                <SpotlightCard
                  delay={index * 0.08}
                  className={`dossier-card h-full p-6 transition-all duration-200 hover:shadow-lg ${group.color ?? ""}`}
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
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="text-xs flex items-start gap-2 leading-relaxed"
                      >
                        <span className="text-primary mt-1 font-mono">&gt;</span>
                        <span>
                          <span className="font-mono text-foreground/90">{tool.name}</span>
                          <span className="text-muted/70">: {tool.note}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">
              No tools yet. Add yours in src/content/uses.ts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
