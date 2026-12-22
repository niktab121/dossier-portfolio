import ProjectsContent from "./ProjectsContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Selected projects with their stack, challenges and solutions.",
  path: "/projects",
});

export default function Page() {
  requireFeature("projects");
  return <ProjectsContent />;
}
