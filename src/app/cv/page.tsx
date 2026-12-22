import CvContent from "./CvContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config";

export const metadata = pageMetadata({
  title: "Resume",
  description: `Resume of ${siteConfig.author.name}: experience, education, certifications and projects.`,
  path: "/cv",
});

export default function Page() {
  requireFeature("cv");
  return <CvContent />;
}
