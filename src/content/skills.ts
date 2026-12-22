import type { SkillGroup } from "@/types/content";

/**
 * Skill groups shown on the Skills page.
 *
 * Empty by default: the template does not invent a profile. Add groups like:
 *
 *   {
 *     title: "Languages",
 *     icon: "code",
 *     color: "border-emerald-500/20 hover:border-emerald-500/40",
 *     skills: ["TypeScript", "Python"],
 *   }
 */
export const skillGroups: SkillGroup[] = [];
