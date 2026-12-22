"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

interface SpotlightCardProps {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}

/**
 * Card that reveals on scroll and follows the cursor with a warm spotlight.
 */
export default function SpotlightCard({ className = "", children, delay = 0 }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={`spotlight-card relative overflow-hidden ${className}`}
    >
      <div
        className="halo pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), var(--glow-color), transparent 70%)",
        }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  );
}