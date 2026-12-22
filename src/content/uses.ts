import type { ToolGroup } from "@/types/content";

/**
 * Tools listed on the Uses page.
 *
 * Empty by default. Add groups like:
 *
 *   {
 *     title: "Development",
 *     icon: "code",
 *     color: "border-emerald-500/20 hover:border-emerald-500/40",
 *     tools: [{ name: "VS Code", note: "editor" }],
 *   }
 */
export const toolGroups: ToolGroup[] = [];

/** Optional date shown above the tool list. */
export const usesLastUpdated: string | undefined = undefined;
