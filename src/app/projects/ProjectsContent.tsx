"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SpotlightCard from "@/components/SpotlightCard";
import Icon from "@/components/Icon";
import { GithubIcon } from "@/components/BrandIcons";
import { projects } from "@/content/projects";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function Projects() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-04"
          title="Projects"
          kicker="Work added to the file"
          description="A selection of tools and systems you have built. Add your own entries in src/content/projects.ts."
        />

        {projects.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {projects.map((project, index) => (
              <SpotlightCard
                key={`${project.title}-${index}`}
                delay={index * 0.1}
                className="dossier-card p-6 space-y-6 hover:shadow-lg transition-shadow duration-200"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 border border-card-border bg-background rounded-md">
                      <Icon name={project.icon ?? "folder"} className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="meta-label text-muted/40">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h2 className="font-serif text-2xl font-semibold text-foreground">
                          {project.title}
                        </h2>
                      </div>
                      <p className="text-xs text-muted/70 mt-0.5 pl-6">{project.type}</p>
                    </div>
                  </div>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono border border-card-border bg-background px-2 py-1.5 rounded text-muted hover:text-primary transition-colors duration-150"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono border border-card-border bg-background px-2 py-1.5 rounded text-muted hover:text-primary transition-colors duration-150"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <p className="meta-label mb-1.5">/ Description</p>
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Challenge & solution */}
                  {(project.challenge || project.solution) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                      {project.challenge && (
                        <div className="border border-card-border bg-background/40 p-4 rounded-md">
                          <p className="text-primary block font-bold mb-1.5">/ Technical challenge</p>
                          <p className="text-muted leading-relaxed font-sans text-xs">
                            {project.challenge}
                          </p>
                        </div>
                      )}
                      {project.solution && (
                        <div className="border border-card-border bg-background/40 p-4 rounded-md">
                          <p className="text-emerald-600 block font-bold mb-1.5">/ Solution</p>
                          <p className="text-muted leading-relaxed font-sans text-xs">
                            {project.solution}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tech badges */}
                  {project.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono border border-card-border bg-card px-2.5 py-1 rounded text-muted-dark hover:text-foreground hover:border-accent transition-colors duration-150"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12 dossier-card bg-card/20">
            <p className="text-sm text-muted">
              No projects yet. Add yours in src/content/projects.ts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
