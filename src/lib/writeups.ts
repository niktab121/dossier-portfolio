import fs from "fs";
import path from "path";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import { defaultSchema } from "hast-util-sanitize";

const writeupsDirectory = path.join(process.cwd(), "src/content/writeups");

export interface Writeup {
  slug: string;
  title: string;
  category: string;
  platform: string;
  difficulty: string;
  status: string;
  date: string;
  tools: string[];
  tags: string[];
  excerpt: string;
  readingMinutes: number;
  content: string;
}

export interface TagSummary {
  tag: string;
  slug: string;
  count: number;
}

export interface ArchiveMonth {
  month: number;
  label: string;
  writeups: Writeup[];
}

export interface ArchiveYear {
  year: string;
  count: number;
  months: ArchiveMonth[];
}

export interface TocEntry {
  id: string;
  label: string;
  depth: number;
}

const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/;

const REQUIRED_FIELDS = [
  "title",
  "category",
  "platform",
  "difficulty",
  "date",
  "tools",
  "excerpt",
] as const;

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Decodes the HTML entities produced by the Markdown renderer (headings, TOC). */
function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#x27;/gi, "'")
    .replace(/&amp;/g, "&");
}

/**
 * Normalizes a heading into an anchor: accents removed, emoji and punctuation
 * stripped, spaces converted to dashes.
 */
export function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function unquote(value: string): string {
  return value.replace(/^["']|["']$/g, "");
}

function parseFrontmatterBlock(block: string): Record<string, string> {
  const metadata: Record<string, string> = {};

  for (const line of block.split(/\r?\n/)) {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) continue;
    metadata[line.slice(0, colonIndex).trim()] = line
      .slice(colonIndex + 1)
      .trim();
  }

  return metadata;
}

/** Validates a JSON array of non-empty strings, or returns `null`. */
function parseStringArray(raw: string): string[] | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every((value) => typeof value === "string" && value.trim())
    ) {
      return parsed.map((value) => value.trim());
    }
  } catch {
    // The caller's error message points at the file to fix.
  }

  return null;
}

function parseTools(raw: string, slug: string): string[] {
  const tools = parseStringArray(raw);

  if (tools) return tools;

  throw new Error(`Invalid frontmatter in ${slug}: tools must be a JSON array of strings.`);
}

// `tags` stays optional: without it, category and platform act as tags so
// existing articles do not need to be annotated.
function parseTags(raw: string | undefined, slug: string): string[] {
  if (!raw) return [];

  const tags = parseStringArray(raw);

  if (tags) return tags;

  throw new Error(`Invalid frontmatter in ${slug}: tags must be a JSON array of strings.`);
}

/** Normalizes a tag into a URL segment: "My Tag" -> "my-tag". */
export function slugifyTag(tag: string): string {
  return tag
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Reading time in minutes, excluding code blocks (~200 words/minute). */
export function estimateReadingTime(content: string): number {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~-]+/g, " ")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

  return Math.max(1, Math.ceil(words / 200));
}

/** Builds a writeup from the raw content of a Markdown file. */
function parseWriteup(slug: string, fileContents: string): Writeup {
  const match = fileContents.match(FRONTMATTER_PATTERN);

  if (!match) {
    throw new Error(`Invalid frontmatter in ${slug}: metadata block missing or not closed.`);
  }

  const [, frontmatterBlock, content] = match;
  const metadata = parseFrontmatterBlock(frontmatterBlock);

  for (const field of REQUIRED_FIELDS) {
    if (!metadata[field]) {
      throw new Error(`Invalid frontmatter in ${slug}: required field "${field}" missing.`);
    }
  }

  const date = unquote(metadata.date);
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (
    !ISO_DATE_PATTERN.test(date) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`Invalid frontmatter in ${slug}: ISO date YYYY-MM-DD required.`);
  }

  const status = metadata.status ? unquote(metadata.status) : "Solved";
  if (!["Solved", "Needs verification", "Partial", "Unresolved"].includes(status)) {
    throw new Error(`Invalid frontmatter in ${slug}: unknown status.`);
  }

  const category = unquote(metadata.category);
  const platform = unquote(metadata.platform);
  const customTags = parseTags(metadata.tags, slug);
  const tags = Array.from(new Set([category, platform, ...customTags]));

  return {
    slug,
    title: unquote(metadata.title),
    category,
    platform,
    difficulty: unquote(metadata.difficulty),
    status,
    date,
    tools: parseTools(metadata.tools, slug),
    tags,
    excerpt: unquote(metadata.excerpt).replace(/\\"/g, '"'),
    readingMinutes: estimateReadingTime(content),
    content,
  };
}

function getHastText(node: any): string { // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!node) return "";
  if (node.type === "text") return node.value || "";
  if (Array.isArray(node.children)) {
    return node.children.map(getHastText).join("");
  }
  return "";
}

function rehypeCustomSlugs() {
  return (tree: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
    const used = new Map<string, number>();
    visit(tree, "element", (node: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      if (!/^h[1-6]$/.test(node.tagName)) return;
      const plainText = getHastText(node);
      const base = slugifyHeading(plainText) || "section";
      const occurrences = used.get(base) ?? 0;
      used.set(base, occurrences + 1);
      const id = occurrences === 0 ? base : `${base}-${occurrences + 1}`;
      node.properties = node.properties || {};
      node.properties.id = id;
    });
  };
}

const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    "*": [
      ...(defaultSchema.attributes?.["*"] || []),
      "className",
      "id",
      "style",
      "ariaHidden",
      "aria-hidden",
      "role",
      "tabIndex",
      "tabindex",
    ],
    a: [...(defaultSchema.attributes?.a || []), "target", "rel", "id"],
    code: [...(defaultSchema.attributes?.code || []), "dataLanguage", "data-language", "data-theme"],
    pre: [...(defaultSchema.attributes?.pre || []), "dataLanguage", "data-language", "data-theme", "tabIndex", "tabindex", "style"],
    span: [...(defaultSchema.attributes?.span || []), "dataLine", "data-line", "style"],
    div: [...(defaultSchema.attributes?.div || []), "className", "style"],
    img: [...(defaultSchema.attributes?.img || []), "loading", "decoding", "srcset", "sizes"],
    h1: [...(defaultSchema.attributes?.h1 || []), "id"],
    h2: [...(defaultSchema.attributes?.h2 || []), "id"],
    h3: [...(defaultSchema.attributes?.h3 || []), "id"],
    h4: [...(defaultSchema.attributes?.h4 || []), "id"],
    h5: [...(defaultSchema.attributes?.h5 || []), "id"],
    h6: [...(defaultSchema.attributes?.h6 || []), "id"],
  },
};

/**
 * Turns Markdown into HTML with a professional render (GFM, Shiki, KaTeX,
 * anchors, XSS sanitizing). Raw HTML blocks are disabled.
 */
export async function renderWriteupMarkdown(content: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeCustomSlugs)
    .use(rehypeKatex)
    .use(rehypePrettyCode, {
      theme: { light: "github-light", dark: "github-dark" },
      keepBackground: false,
      defaultLang: "text",
    })
    .use(rehypeSanitize, { ...sanitizeSchema, clobberPrefix: "" })
    .use(rehypeStringify, { characterReferences: { useNamedReferences: true } })
    .process(content);

  return String(file);
}

const TOC_HEADING_PATTERN = /<h([2-3]) id="([^"]+)">([\s\S]*?)<\/h\1>/g;

/**
 * Extracts the h2/h3 sections from the rendered HTML so that table-of-contents
 * anchors always match the `id` values actually produced.
 */
export function extractTableOfContents(html: string): TocEntry[] {
  const entries: TocEntry[] = [];

  for (const match of html.matchAll(TOC_HEADING_PATTERN)) {
    const label = decodeHtmlEntities(match[3].replace(/<[^>]*>/g, "")).trim();
    if (!label) continue;

    entries.push({
      id: match[2],
      label,
      depth: Number(match[1]),
    });
  }

  return entries;
}

/**
 * Writeups closest to a given one: same category, shared tools and tags.
 * The most recent break ties.
 */
export function getRelatedWriteups(
  current: Writeup,
  writeups: Writeup[] = getWriteups(),
  limit = 3
): Writeup[] {
  const currentTools = new Set(current.tools.map((tool) => tool.toLowerCase()));
  const currentTags = new Set(current.tags.map(slugifyTag));

  return writeups
    .filter((candidate) => candidate.slug !== current.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === current.category) score += 3;
      if (candidate.platform === current.platform) score += 1;

      for (const tool of candidate.tools) {
        if (currentTools.has(tool.toLowerCase())) score += 2;
      }
      for (const tag of candidate.tags) {
        if (currentTags.has(slugifyTag(tag))) score += 1;
      }

      return { candidate, score };
    })
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || (a.candidate.date < b.candidate.date ? 1 : -1)
    )
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function getWriteups(): Writeup[] {
  if (!fs.existsSync(writeupsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(writeupsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) =>
      parseWriteup(
        fileName.replace(/\.md$/, ""),
        fs.readFileSync(path.join(writeupsDirectory, fileName), "utf8")
      )
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getWriteupBySlug(slug: string): Writeup | null {
  // Slugs always come from generateStaticParams, but path traversal is
  // explicitly rejected as a precaution.
  if (slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
    return null;
  }

  try {
    const fullPath = path.join(writeupsDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    return parseWriteup(slug, fs.readFileSync(fullPath, "utf8"));
  } catch {
    return null;
  }
}

/**
 * Tags present in the writeups, with their occurrence count.
 * Sorted by descending frequency, then alphabetically.
 */
export function getWriteupTags(writeups: Writeup[] = getWriteups()): TagSummary[] {
  const summaries = new Map<string, TagSummary>();

  for (const writeup of writeups) {
    for (const tag of writeup.tags) {
      const slug = slugifyTag(tag);
      if (!slug) continue;

      const existing = summaries.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        summaries.set(slug, { tag, slug, count: 1 });
      }
    }
  }

  return Array.from(summaries.values()).sort(
    (a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "fr")
  );
}

/** Writeups carrying the requested tag (compared on the slug). */
export function getWriteupsByTag(tagSlug: string): Writeup[] {
  return getWriteups().filter((writeup) =>
    writeup.tags.some((tag) => slugifyTag(tag) === tagSlug)
  );
}

const MONTH_LABELS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Groups writeups by year then month, newest first. */
export function getWriteupArchive(writeups: Writeup[] = getWriteups()): ArchiveYear[] {
  const years = new Map<string, Map<number, Writeup[]>>();

  for (const writeup of writeups) {
    const [year, month] = writeup.date.split("-");
    const months = years.get(year) ?? new Map<number, Writeup[]>();
    const monthNumber = Number(month);
    const entries = months.get(monthNumber) ?? [];

    entries.push(writeup);
    months.set(monthNumber, entries);
    years.set(year, months);
  }

  return Array.from(years.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, months]) => {
      const sortedMonths = Array.from(months.entries())
        .sort(([a], [b]) => b - a)
        .map(([month, monthWriteups]) => ({
          month,
          label: `${MONTH_LABELS[month - 1]} ${year}`,
          writeups: monthWriteups,
        }));

      return {
        year,
        count: sortedMonths.reduce((total, entry) => total + entry.writeups.length, 0),
        months: sortedMonths,
      };
    });
}
