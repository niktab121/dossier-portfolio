import CtfContent from "./CtfContent";
import { requireFeature } from "@/lib/features";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Competitions",
  description: "Competitions and rankings, with team and results.",
  path: "/ctf",
});

export default function Page() {
  requireFeature("competitions");
  return <CtfContent />;
}
