"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  refCode: string;
  title: string;
  kicker?: string;
  description?: string;
}

export default function PageHeader({ refCode, title, kicker, description }: PageHeaderProps) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 mb-1"
      >
        <span className="meta-label text-primary font-bold">{refCode}</span>
        <span className="flex-1 h-px bg-card-border max-w-12" />
      </motion.div>

      <div className="overflow-hidden pt-1">
        <motion.h1
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight"
        >
          {title}
        </motion.h1>
      </div>

      {kicker && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="meta-label mt-2"
        >
          {kicker}
        </motion.p>
      )}

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-muted/80 text-sm mt-4 max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}