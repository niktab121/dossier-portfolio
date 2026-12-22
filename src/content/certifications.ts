import type { Certification } from "@/types/content";

/**
 * Certifications shown on the Certifications page.
 *
 * Empty by default. Each entry may reference evidence stored in `public/`:
 *
 *   {
 *     code: "CERT",
 *     full: "Certification full name",
 *     issuer: "Issuing organization",
 *     date: "January 2026",
 *     summary: "What the certification covers.",
 *     skills: ["Skill one", "Skill two"],
 *     verifyUrl: "https://example.com/verify",
 *     verifyLabel: "Verify",
 *     image: "/certifications/cert.png",
 *     pdf: "/certifications/cert.pdf",
 *   }
 */
export const certifications: Certification[] = [];
