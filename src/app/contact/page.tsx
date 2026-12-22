import ContactContent from "./ContactContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${siteConfig.author.name}: secure form, social links and resume.`,
  path: "/contact",
});

export default function Page() {
  requireFeature("contact");
  return <ContactContent />;
}
