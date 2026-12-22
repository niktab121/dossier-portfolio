import type { CompetitionResult, CompetitionUpcoming } from "@/types/content";

/**
 * Competition results shown on the CTF page.
 *
 * Empty by default: the template does not invent rankings. Add entries like:
 *
 *   {
 *     event: "Example CTF",
 *     edition: "2026 edition",
 *     team: "Your Team",
 *     rank: "10th",
 *     status: "Ranked",
 *     date: "2026",
 *     note: "Short note about the event.",
 *   }
 */
export const competitionResults: CompetitionResult[] = [];

/** Upcoming competitions, announced before results. */
export const competitionUpcoming: CompetitionUpcoming[] = [];

/** Optional date shown above the results. */
export const competitionsLastUpdated: string | undefined = undefined;
