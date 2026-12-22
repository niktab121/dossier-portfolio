"use client";

import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import Icon from "@/components/Icon";
import { nowItems, nowLastUpdated } from "@/content/now";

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

export default function Now() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-08"
          title="Now"
          kicker="Progress log"
          description="What you are working on right now. Add your entries in src/content/now.ts."
        />

        <div className="flex flex-wrap items-center gap-3">
          {nowLastUpdated && (
            <span className="meta-label">Updated: {nowLastUpdated}</span>
          )}
          <span className="stamp">Current</span>
        </div>

        {nowItems.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {nowItems.map((item, index) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className={item.paragraphs.length > 1 ? "md:col-span-2" : undefined}
              >
                <SpotlightCard
                  delay={index * 0.08}
                  className={`dossier-card h-full p-6 transition-all duration-200 hover:shadow-lg ${item.color ?? ""}`}
                >
                  <div className="flex items-center gap-3 border-b border-card-border pb-3 mb-4">
                    <Icon name={item.icon} className="h-5 w-5 text-accent" />
                    <h2 className="font-serif text-lg font-semibold text-foreground">
                      {item.title}
                    </h2>
                  </div>
                  {item.meta && <p className="meta-label mb-2">{item.meta}</p>}
                  <div className="space-y-2">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-xs text-muted leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono uppercase tracking-wider text-amber-600 border border-amber-500/30 bg-background px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono border border-card-border bg-background px-2 py-1.5 rounded text-muted hover:text-primary transition-colors duration-150"
                    >
                      {item.link.label}
                    </a>
                  )}
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">
              Nothing here yet. Add your current work in src/content/now.ts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
