import type { Metadata } from "next";
import { generateMetadata as generateSEOMetadata, generateBreadcrumbs } from "@/lib/seo";
import { generateFAQSchema } from "@/lib/seo-utils";
import Link from "next/link";
import { faqEntries } from "@/lib/faq-data";

export const metadata: Metadata = generateSEOMetadata({
  title: "Frequently Asked Questions",
  description:
    "Common questions about The Trust Group: project timelines, industries we serve, technologies, how we start projects, post-launch support, and mission-critical engineering.",
  keywords: [
    "FAQ",
    "project timeline",
    "enterprise software",
    "mission-critical",
    "NDA",
    "discovery phase",
    "The Trust Group",
  ],
  url: "/faq",
});

export default function FAQPage() {
  const breadcrumbs = generateBreadcrumbs([
    { name: "Home", url: "/" },
    { name: "FAQ", url: "/faq" },
  ]);

  const faqSchema = generateFAQSchema(
    faqEntries.map((faq) => ({
      question: faq.question,
      answer: faq.ctaLink ? `${faq.answer} ${faq.ctaLink.label}` : faq.answer,
    }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <div className="min-h-screen" style={{ background: "var(--ttg-bg)" }}>
        <section className="px-6 pb-16 pt-36 lg:px-16 lg:pb-20 lg:pt-44">
          <h1
            className="ttg-serif mb-6 text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-[-0.02em]"
            style={{ color: "var(--ttg-navy)" }}
          >
            FAQ
          </h1>
          <p
            className="max-w-[560px] text-[15px] leading-[1.75]"
            style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
          >
            Common questions about our approach.
          </p>
        </section>

        <section className="px-6 pb-24 lg:px-16 lg:pb-32">
          <div className="max-w-[900px] border-t border-[var(--ttg-border)]">
            {faqEntries.map((faq) => (
              <details key={faq.question} className="ttg-faq group border-b border-[var(--ttg-border)]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-7">
                  <h2
                    className="ttg-serif text-[clamp(20px,2vw,24px)] leading-[1.25]"
                    style={{ color: "var(--ttg-navy)" }}
                  >
                    {faq.question}
                  </h2>
                  <span
                    aria-hidden
                    className="mt-1 text-[20px] leading-none transition-transform duration-150 group-open:rotate-45"
                    style={{ color: "var(--ttg-muted)" }}
                  >
                    +
                  </span>
                </summary>
                <p
                  className="max-w-[680px] pb-8 text-[15px] leading-[1.75]"
                  style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
                >
                  {faq.answer}
                  {faq.ctaLink && (
                    <>
                      {" "}
                      <Link
                        href={faq.ctaLink.href}
                        className="underline underline-offset-4"
                        style={{ color: "var(--ttg-navy)" }}
                      >
                        {faq.ctaLink.label}
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
