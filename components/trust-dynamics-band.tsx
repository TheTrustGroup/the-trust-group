import type * as React from "react";
import Link from "next/link";

/**
 * Trust Dynamics — the autonomous systems division of The Trust Group.
 * Capability-level only: problem spaces, no product names, no deployments.
 * Sea is intentionally not shown yet.
 */
const DOMAINS = [
  {
    index: "01",
    title: "Land",
    body: "Ground robots and edge vision for inspection, logistics and site monitoring, where distances are long and conditions are hard.",
  },
  {
    index: "02",
    title: "Air",
    body: "Drones for aerial sensing, mapping and infrastructure inspection, with decisions made on board rather than in the cloud.",
  },
] as const;

interface TrustDynamicsBandProps {
  /** Render as the /trust-dynamics page: the lockup is the page h1 and a briefing button is shown. */
  asPage?: boolean;
}

export function TrustDynamicsBand({ asPage = false }: TrustDynamicsBandProps = {}) {
  const Heading = asPage ? "h1" : "h2";
  const SubHeading = asPage ? "h2" : "h3";
  const lockupHref = asPage ? undefined : "/trust-dynamics";
  return (
    <section
      className={`relative overflow-hidden px-6 lg:px-16 ${
        asPage ? "pb-20 pt-36 md:pb-[120px] lg:pt-44" : "py-20 md:py-[120px]"
      }`}
      style={{ background: "var(--ttg-navy)" }}
      aria-labelledby="trust-dynamics-heading"
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <p
            className="mb-10 text-[12px] uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--ttg-font-sans)", color: "#c8a96e" }}
          >
            A division of The Trust Group
          </p>
          <Heading id="trust-dynamics-heading" className="m-0">
            <MaybeLink href={lockupHref}>
            {/* Phones: compact master lockup (tagline aligned under the wordmark). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/trust-dynamics-compact-dark.png"
              alt="Trust Dynamics: Autonomy, Engineered"
              width={1598}
              height={504}
              className="block h-auto w-[300px] max-w-full sm:hidden"
            />
            {/* Tablet and desktop: horizontal lockup. Tagline as live text so it
                matches the master lockup and stays crisp at every size. */}
            <span className="relative hidden sm:block sm:w-[380px] lg:w-[440px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/trust-dynamics-wordmark-dark.svg"
                alt="Trust Dynamics"
                width={1400}
                height={309}
                className="block h-auto w-full"
              />
              <span
                className="absolute m-0 whitespace-nowrap text-[13px] uppercase leading-none tracking-[0.11em] lg:text-[15px]"
                style={{
                  fontFamily: "var(--ttg-font-sans)",
                  color: "#d4b67c",
                  left: "26.43%",
                  top: "62%",
                }}
              >
                Autonomy, Engineered
              </span>
            </span>
            </MaybeLink>
          </Heading>
          <p
            className="mt-10 max-w-[440px] text-[15px] leading-[1.8]"
            style={{ fontFamily: "var(--ttg-font-sans)", color: "rgba(255,255,255,0.72)" }}
          >
            Our autonomous systems division. Physical AI that extends what people
            can do: drones, ground robots and edge AI for work that is too remote,
            too large or too risky to do by hand.
          </p>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-10">
            {asPage ? (
              <Link href="/contact" className="ttg-btn-pill ttg-btn-pill--gold whitespace-nowrap">
                Request a Private Briefing
              </Link>
            ) : (
              <Link
                href="/trust-dynamics"
                className="inline-block text-[12px] uppercase tracking-[0.1em] no-underline"
                style={{ fontFamily: "var(--ttg-font-sans)", color: "#c8a96e" }}
              >
                Trust Dynamics <span aria-hidden>→</span>
              </Link>
            )}
            <Link
              href="/blog/physical-ai-explained"
              className="inline-block text-[12px] uppercase tracking-[0.1em] no-underline"
              style={{ fontFamily: "var(--ttg-font-sans)", color: "rgba(255,255,255,0.72)" }}
            >
              Read: Physical AI, Explained <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div
          className="grid grid-cols-1 self-end sm:grid-cols-2"
          style={{ borderTop: "1px solid rgba(200,169,110,0.28)" }}
        >
          {DOMAINS.map((d, i) => (
            <div
              key={d.title}
              className={`py-10 sm:pr-10 ${i > 0 ? "sm:border-l sm:pl-10" : ""} ${
                i > 0 ? "border-t sm:border-t-0" : ""
              }`}
              style={{ borderColor: "rgba(200,169,110,0.28)" }}
            >
              <span
                className="block text-[12px] tracking-[0.18em]"
                style={{ fontFamily: "var(--ttg-font-sans)", color: "rgba(200,169,110,0.8)" }}
                aria-hidden
              >
                {d.index}
              </span>
              <SubHeading
                className="ttg-serif mt-6 text-[34px] leading-[1.05]"
                style={{ color: "#ffffff" }}
              >
                {d.title}
              </SubHeading>
              <p
                className="mt-5 text-[14px] leading-[1.75]"
                style={{ fontFamily: "var(--ttg-font-sans)", color: "rgba(255,255,255,0.66)" }}
              >
                {d.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MaybeLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <>{children}</>;
  return (
    <Link href={href} className="block no-underline" aria-label="Trust Dynamics: Autonomy, Engineered. About the division">
      {children}
    </Link>
  );
}
