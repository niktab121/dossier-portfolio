import SkillsContent from "./SkillsContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Skills",
  description: "Skills and technologies grouped by area.",
  path: "/skills",
});

export default function Page() {
  requireFeature("skills");
  return <SkillsContent />;
}
