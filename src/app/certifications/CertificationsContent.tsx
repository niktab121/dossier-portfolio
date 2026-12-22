"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Download, Hourglass } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import { siteConfig } from "@/config";
import { certifications } from "@/content/certifications";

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

export default function CertificationsContent() {
  const { features } = siteConfig;

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-10"
          title="Certifications"
          kicker="Supporting documents"
          description="Your certifications, defensive or offensive: each entry carries its date, its evidence and its identifier. Nothing is claimed before it is issued. Add yours in src/content/certifications.ts."
        />

        <div className="flex flex-wrap items-center gap-3">
          <span className="stamp">Public verification</span>
          <span className="stamp" style={{ color: "var(--success)", borderColor: "var(--success)" }}>
            {certifications.length} delivered
          </span>
        </div>

        {certifications.length === 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <SpotlightCard className="dossier-card p-6">
                <div className="flex items-start gap-4">
                  <Hourglass className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h2 className="font-serif text-lg font-semibold text-foreground">
                      No certification yet
                    </h2>
                    <p className="text-sm text-muted/90 leading-relaxed max-w-2xl">
                      Each title will be added here once delivered, with its date, its PDF and
                      its verification link. The structure is ready in{" "}
                      <code>src/content/certifications.ts</code>.
                    </p>
                    {features.cv && (
                      <Link
                        href="/cv"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        Resume and achievements
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {certifications.map((cert, index) => (
              <motion.div key={cert.code} variants={itemVariants}>
                <SpotlightCard className="dossier-card h-full p-6" delay={index * 0.08}>
                  <div className="flex items-center justify-between gap-4 border-b border-card-border pb-3 mb-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <BadgeCheck className="h-5 w-5 text-accent" />
                      <h2 className="font-serif text-lg font-semibold text-foreground">
                        <span className="font-mono text-accent">{cert.code}</span>
                      </h2>
                    </div>
                    <span className="stamp" style={{ color: "var(--success)", borderColor: "var(--success)" }}>
                      {cert.date}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-foreground">{cert.full}</p>
                  <p className="meta-label mt-1">{cert.issuer}</p>

                  {cert.image && (
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Preview of the ${cert.code} certificate`}
                      className="mt-4 block overflow-hidden rounded border border-card-border bg-background"
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.code} certificate`}
                        width={800}
                        height={520}
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="h-auto w-full object-contain"
                      />
                    </a>
                  )}

                  <p className="text-xs text-muted/80 leading-relaxed mt-3">{cert.summary}</p>

                  {cert.skills.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cert.skills.map((item) => (
                        <li key={item} className="stamp text-[0.6rem]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap gap-4">
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        {cert.verifyLabel ?? "Verify"}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {cert.pdf && (
                      <a
                        href={cert.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        Download the PDF
                        <Download className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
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
                  <BadgeCheck className="h-5 w-5 text-accent" />
                  <h2 className="font-serif text-lg font-semibold text-foreground">
                    Related pages
                  </h2>
                </div>
                <span className="meta-label">Links</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {features.cv && (
                  <Link
                    href="/cv"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    Resume and achievements
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
                {features.skills && (
                  <Link
                    href="/skills"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    Technical skills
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
