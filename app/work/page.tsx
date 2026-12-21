import { Metadata } from "next";
import dynamic from "next/dynamic";
import { generateMetadata as genMeta } from "@/lib/seo";
import { PageContentLoader } from "@/components/loading/page-content-loader";

const WorkPageClient = dynamic(
  () => import("./WorkPageClient").then((m) => ({ default: m.WorkPageClient })),
  { loading: () => <PageContentLoader />, ssr: true }
);

export const metadata: Metadata = genMeta({
  title: "Our Work",
  description:
    "Engagements we do not publish by name. Client identity, screenshots, and production URLs are withheld. Detail is shared under NDA in a private briefing.",
  keywords: [
    "engagements",
    "confidential work",
    "defense",
    "enterprise",
    "AI systems",
    "The Trust Group",
  ],
  url: "/work",
});

export default function WorkPage() {
  return <WorkPageClient />;
}
