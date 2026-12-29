import Link from "next/link";
import { TTGSectionHeading } from "@/components/ttg/section-heading";

interface ServiceContactFormProps {
  /** Kept for the template's call; the closing band no longer varies by service. */
  serviceName?: string;
  prefillService?: string;
}

/**
 * Closing band on every service page. One path to a conversation: the short
 * private briefing form at /contact, instead of a second, longer form here.
 */
export function ServiceContactForm(_props: ServiceContactFormProps) {
  return (
    <section
      className="ttg-section border-t border-[var(--ttg-border)] px-6 py-20 md:py-[100px] lg:px-16"
      style={{ background: "var(--ttg-bg)" }}
    >
      <TTGSectionHeading
        title="Start a conversation"
        description="Share your requirements and we'll respond within 24 hours. Confidential, no obligation, NDA available from the first conversation."
        className="!mb-0"
        aside={
          <Link href="/contact" className="ttg-btn-pill whitespace-nowrap">
            Request a Private Briefing
          </Link>
        }
      />
    </section>
  );
}
