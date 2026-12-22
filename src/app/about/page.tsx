import AboutContent from "./AboutContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${siteConfig.author.name}: biography, background and experience.`,
  path: "/about",
});

export default function Page() {
  requireFeature("about");
  return <AboutContent />;
}
