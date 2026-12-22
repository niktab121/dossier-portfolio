import CertificationsContent from "./CertificationsContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Certifications",
  description: "Certifications with their dates, evidence and verification links.",
  path: "/certifications",
});

export default function Page() {
  requireFeature("certifications");
  return <CertificationsContent />;
}
