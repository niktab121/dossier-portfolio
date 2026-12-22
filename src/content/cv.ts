import type { CvData } from "@/types/content";

/**
 * Resume page content.
 *
 * Every list starts empty: sections render an empty state until you fill them.
 * Example entries are shown in the comments below.
 */
export const cvData: CvData = {
  headerStamps: [
    // "City, Country",
    // "Open to opportunities",
  ],
  experience: [
    // {
    //   period: "2025 - now",
    //   title: "Your Role",
    //   org: "Your Company",
    //   location: "City, Country",
    //   description: "One line about the job.",
    // },
  ],
  // education: {
  //   period: "2022 - 2026",
  //   degree: "Your Degree",
  //   school: "Your School",
  //   description: "What you studied.",
  //   thesis: { title: "Thesis title", description: "Short thesis summary." },
  // },
  certifications: [
    // {
    //   name: "CERT",
    //   full: "Certification full name",
    //   status: "Obtained · Jan. 2026",
    //   active: true,
    //   note: "What the certification covers.",
    // },
  ],
  skillGroups: [
    // {
    //   title: "Languages",
    //   icon: "code",
    //   skills: ["TypeScript", "Python"],
    // },
  ],
  projectLinks: [
    // {
    //   name: "Your Project",
    //   type: "One line description",
    //   href: "https://github.com/your-username/your-project",
    // },
  ],
  // ctfStats: {
  //   totalWriteups: 0,
  //   platforms: [{ platform: "Example CTF", writeups: 0 }],
  // },
  // ctfCategories: [{ category: "Web", count: 0 }],
};
