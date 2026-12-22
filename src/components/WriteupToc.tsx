import type { TocEntry } from "@/lib/writeups";

interface WriteupTocProps {
  entries: TocEntry[];
}

export default function WriteupToc({ entries }: WriteupTocProps) {
  if (entries.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="text-left">
      <p className="meta-label mb-3">Contents</p>
      <ol className="space-y-1.5 border-l border-card-border/70">
        {entries.map((entry) => (
          <li key={entry.id} className={entry.depth === 3 ? "pl-4" : ""}>
            <a
              href={`#${entry.id}`}
              className="block border-l border-transparent pl-3 -ml-px text-xs leading-relaxed text-muted transition-colors hover:border-primary/60 hover:text-foreground"
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
