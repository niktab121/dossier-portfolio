import type { NowItem } from "@/types/content";

/**
 * "Now" page entries: what you are working on at the moment.
 *
 * Empty by default. Add items like:
 *
 *   {
 *     title: "Learning",
 *     icon: "graduation",
 *     paragraphs: ["What you are learning right now."],
 *     tags: ["TypeScript", "Rust"],
 *   }
 */
export const nowItems: NowItem[] = [];

/** Optional date shown above the entries, e.g. "January 2026". */
export const nowLastUpdated: string | undefined = undefined;
