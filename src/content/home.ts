import type { HomeData } from "@/types/content";

/**
 * Home page content.
 *
 * Everything here is a placeholder: replace the values with your own text.
 * Terminal lines are typed one by one in the "live output" card.
 */
export const homeData: HomeData = {
  caseLabel: "Case file · portfolio template",
  headline: "Developer · Writer · Investigator",
  bio: "Your Biography. Describe who you are, what you build and what you write about. This paragraph appears on the home page; edit it in src/content/home.ts.",
  terminalLines: [
    "$ whoami",
    "your-name",
    "$ ls projects/",
    "your-project/",
    "$ cat README.md",
    "# Your Portfolio",
    "Edit src/content/ to make it yours.",
    "",
    "STATUS: READY TO CUSTOMIZE...",
  ],
  evidenceMeta: [
    { label: "Role:", value: "Your Role" },
    { label: "Class:", value: "PUBLIC" },
    { label: "Stack:", value: "Next.js" },
  ],
  dossierFields: [
    { label: "Role", value: "Your Role" },
    { label: "Focus", value: "Your Focus" },
    { label: "Status", value: "Ready" },
  ],
};
