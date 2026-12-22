"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, Clock } from "lucide-react";
import { Writeup } from "@/lib/writeups";

interface WriteupsListProps {
  writeups: Writeup[];
}

export default function WriteupsList({ writeups }: WriteupsListProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(writeups.map((w) => w.category)))];

  const filteredWriteups = writeups.filter((w) => {
    const matchesSearch =
      w.title.toLowerCase().includes(search.toLowerCase()) ||
      w.platform.toLowerCase().includes(search.toLowerCase()) ||
      w.tools.some((t) => t.toLowerCase().includes(search.toLowerCase())) ||
      w.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = selectedCategory === "All" || w.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
      case "facile":
        return "border-emerald-500/20 bg-emerald-500/5 text-emerald-500";
      case "medium":
      case "moyen":
        return "border-amber-500/20 bg-amber-500/5 text-amber-500";
      case "hard":
      case "difficile":
        return "border-rose-500/20 bg-rose-500/5 text-rose-500";
      default:
        return "border-card-border bg-card text-muted";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "forensics":
        return "border-accent/20 bg-accent/5 text-accent";
      case "crypto":
        return "border-sky-500/20 bg-sky-500/5 text-sky-500";
      case "reverse":
        return "border-primary/20 bg-primary/5 text-primary";
      case "pwn":
        return "border-rose-500/20 bg-rose-500/5 text-rose-500";
      case "web":
        return "border-amber-500/20 bg-amber-500/5 text-amber-500";
      case "osint":
        return "border-teal-500/20 bg-teal-500/5 text-teal-500";
      default:
        return "border-card-border bg-card text-muted";
    }
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted/60" />
          <input
            type="text"
            placeholder="Search by title, tool or tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-card-border bg-card/45 rounded-md text-sm text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted/50"
          />
        </div>

        {/* Category Filters (Mobile Slider/Desktop Wrap) */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count = category === "All" 
              ? writeups.length 
              : writeups.filter((w) => w.category === category).length;
            
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors duration-150 ${
                  isSelected
                    ? "bg-primary text-white border-primary"
                    : "bg-card/45 text-muted border-card-border hover:border-muted hover:text-foreground"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {filteredWriteups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredWriteups.map((writeup) => (
            <div
              key={writeup.slug}
              className="dossier-card p-5 hover:border-primary/45 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Meta Header */}
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <div className="flex items-center gap-1.5 text-muted/70">
                    <Calendar className="h-3 w-3" />
                    <span>{writeup.date}</span>
                    <span>•</span>
                    <span className="text-primary font-bold">{writeup.platform}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {writeup.readingMinutes} min
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 border rounded uppercase font-bold ${getDifficultyColor(writeup.difficulty)}`}>
                    {writeup.difficulty}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-semibold text-foreground hover:text-primary transition-colors duration-150 leading-snug">
                  <Link href={`/writeups/${writeup.slug}`}>{writeup.title}</Link>
                </h3>

                <p className="text-xs font-mono text-muted">{writeup.status}</p>

                {/* Excerpt */}
                <p className="text-xs text-muted/80 leading-relaxed line-clamp-3">
                  {writeup.excerpt}
                </p>
              </div>

              {/* Footer info */}
              <div className="mt-5 pt-4 border-t border-card-border/50 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  {/* Category Badge */}
                  <span className={`text-[10px] font-mono px-2 py-0.5 border rounded uppercase font-bold ${getCategoryColor(writeup.category)}`}>
                    {writeup.category}
                  </span>

                  <Link
                    href={`/writeups/${writeup.slug}`}
                    className="text-xs font-mono font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    <span>Read</span>
                    <span>&rarr;</span>
                  </Link>
                </div>

                {/* Tools tags */}
                {writeup.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {writeup.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="text-[9px] font-mono border border-card-border bg-card px-1.5 py-0.5 rounded text-muted/60"
                      >
                        {tool}
                      </span>
                    ))}
                    {writeup.tools.length > 4 && (
                      <span className="text-[9px] font-mono text-muted/40 px-1 py-0.5">
                        +{writeup.tools.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 dossier-card bg-card/20">
          <p className="text-sm text-muted">No article matches this search.</p>
        </div>
      )}
    </div>
  );
}
