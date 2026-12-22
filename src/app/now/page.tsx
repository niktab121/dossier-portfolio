import NowContent from "./NowContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Now",
  description: "What is being worked on right now.",
  path: "/now",
});

export default function Page() {
  requireFeature("now");
  return <NowContent />;
}
