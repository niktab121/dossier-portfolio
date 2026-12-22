import type { AboutData } from "@/types/content";

/**
 * About page content.
 *
 * Education and experience start empty on purpose: the template never invents
 * a career. Fill the arrays and the matching sections appear automatically.
 */
export const aboutData: AboutData = {
  biography:
    "Your Biography. Introduce yourself, your background and what you work on. This text is edited in src/content/about.ts and reused in the page header.",
  focusAreas: [
    // {
    //   label: "Focus area",
    //   description: "One sentence describing what you do in this area.",
    // },
  ],
  education: [
    // {
    //   period: "2022 - 2026",
    //   title: "Your Degree",
    //   org: "Your School",
    //   location: "City, Country",
    //   description: "What you studied.",
    // },
  ],
  experience: [
    // {
    //   period: "2025 - now",
    //   title: "Your Role",
    //   org: "Your Company",
    //   location: "City, Country",
    //   description: "What you did there.",
    // },
  ],
  // featuredProject: {
  //   title: "Your Project",
  //   stamp: "Project",
  //   description: "A short paragraph about a project you are proud of.",
  // },
  // certificationsNote:
  //   "A sentence about your certifications, shown with links to the other pages.",
};
