import type { Project } from "@/types/content";

/**
 * Portfolio projects.
 *
 * One placeholder entry ships with the template so the card layout is visible.
 * Replace it with your own projects, or empty the array to show the empty state.
 */
export const projects: Project[] = [
  {
    title: "Your Project",
    type: "Project type",
    icon: "folder",
    description: "A short description of what your project does and who it is for.",
    stack: ["TypeScript", "Next.js"],
    challenge: "The main technical challenge you faced while building it.",
    solution: "How you solved that challenge.",
    github: "https://github.com/your-username/your-project",
  },
];
