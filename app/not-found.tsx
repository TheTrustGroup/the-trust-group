import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | The Trust Group",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section
      className="ttg-section min-h-[70vh] flex flex-col justify-center px-6 lg:px-16 py-32"
      style={{ background: "var(--ttg-bg)" }}
      aria-labelledby="not-found-heading"
    >
      <p
        className="text-[12px] uppercase tracking-[0.18em] mb-6"
        style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
      >
        Error 404
      </p>
      <h1
        id="not-found-heading"
        className="ttg-serif text-[clamp(40px,5vw,72px)] leading-[1] tracking-[-0.02em] mb-6"
        style={{ color: "var(--ttg-navy)" }}
      >
        This page does not exist.
      </h1>
      <p
        className="text-[15px] leading-[1.75] max-w-[520px] mb-12"
        style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
      >
        The address may be wrong, or the page has been retired.
      </p>
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        <Link href="/" className="ttg-btn-pill whitespace-nowrap">
          Return home
        </Link>
        <Link
          href="/contact"
          className="whitespace-nowrap text-[13px] uppercase tracking-[0.1em] no-underline"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-navy)" }}
        >
          Request a Private Briefing →
        </Link>
      </div>
    </section>
  );
}
