import UsesContent from "./UsesContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Uses",
  description: "Hardware and software used day to day.",
  path: "/uses",
});

export default function Page() {
  requireFeature("uses");
  return <UsesContent />;
}
