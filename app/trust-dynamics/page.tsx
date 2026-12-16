import type { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { TrustDynamicsBand } from "@/components/trust-dynamics-band";

export const metadata: Metadata = genMeta({
  title: "Trust Dynamics",
  description:
    "Trust Dynamics, the autonomous systems division of The Trust Group. Robotics, drones and edge AI for work that is too remote, too large or too risky to do by hand. Briefings by request.",
  keywords: ["Trust Dynamics", "autonomous systems", "robotics", "drones", "edge AI", "The Trust Group"],
  url: "/trust-dynamics",
});

export default function TrustDynamicsPage() {
  return <TrustDynamicsBand asPage />;
}
