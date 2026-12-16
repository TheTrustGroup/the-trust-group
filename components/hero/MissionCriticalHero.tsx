import Link from "next/link";

const TICKER_ITEMS = [
  { desc: "Architecture before\nimplementation" },
  { desc: "Client identity\nwithheld by default" },
  { desc: "Detail shared\nunder NDA only" },
  { desc: "Anonymous summaries\non /work" },
  { desc: "Private briefing\nfor references" },
] as const;

/**
 * Mission-critical hero: light TTG design system — warm cream bg, navy text,
 * Cormorant Garamond serif, pill CTA. Matches live site / footer.
 */
export function MissionCriticalHero() {
  return (
    <section
      className="ttg-section relative min-h-screen grid grid-rows-[1fr_auto] overflow-hidden"
      style={{ background: "var(--ttg-bg)" }}
      aria-label="Introduction"
    >
      {/* Corner brackets — navy */}
      <div
        className="absolute w-6 h-6 border-t border-l border-[var(--ttg-navy)] left-6 lg:left-16"
        style={{ top: "80px" }}
        aria-hidden
      />
      <div
        className="absolute w-6 h-6 border-t border-r border-[var(--ttg-navy)] right-6 lg:right-16"
        style={{ top: "80px" }}
        aria-hidden
      />
      <div
        className="absolute w-6 h-6 border-b border-l border-[var(--ttg-navy)] left-6 lg:left-16"
        style={{ bottom: "60px" }}
        aria-hidden
      />
      <div
        className="absolute w-6 h-6 border-b border-r border-[var(--ttg-navy)] right-6 lg:right-16"
        style={{ bottom: "60px" }}
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center max-w-[900px] pt-[130px] px-6 lg:pt-40 lg:px-16">
        <div
          className="ttg-reveal flex items-start gap-3 mb-10"
          style={{ animationDelay: "0s" }}
        >
          <div
            className="mt-[6px] w-1.5 h-1.5 shrink-0 rounded-full bg-[#c8a96e]"
            style={{
              animation: "trust-statusPulse 3s ease-in-out infinite",
            }}
          />
          <span
            className="text-[12px] uppercase tracking-[0.14em]"
            style={{
              fontFamily: "var(--ttg-font-sans)",
              color: "var(--ttg-muted)",
            }}
          >
            Currently accepting{" "}
            <span className="whitespace-nowrap" style={{ color: "var(--ttg-navy)" }}>select engagements</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Response within 24 hours</span>
          </span>
        </div>

        <h1
          className="ttg-reveal ttg-serif text-[clamp(44px,6.5vw,88px)] leading-[0.96] tracking-[-0.025em] mb-9"
          style={{
            animationDelay: "0.1s",
            color: "var(--ttg-navy)",
          }}
        >
          <span className="block overflow-hidden">We build</span>
          <span className="block overflow-hidden whitespace-nowrap sm:pl-[clamp(60px,8vw,140px)]">
            mission-critical
          </span>
          <span className="block overflow-hidden">
            <em className="italic text-[var(--ttg-navy)]">systems.</em>
          </span>
        </h1>

        <p
          className="ttg-reveal max-w-[520px] text-[15px] leading-[1.75] mb-12 [text-wrap:balance]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--ttg-muted)",
            animationDelay: "0.15s",
          }}
        >
          Software, AI and autonomous systems for organizations where
          failure is not an option.
        </p>

        <div
          className="ttg-reveal flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8"
          style={{ animationDelay: "0.2s" }}
        >
          <Link
            href="/contact"
            className="ttg-btn-pill whitespace-nowrap"
          >
            Request a Private Briefing
          </Link>
          <Link
            href="/work"
            className="ttg-hero-secondary-link whitespace-nowrap text-[13px] uppercase tracking-[0.1em] no-underline transition-colors flex items-center gap-2"
            style={{
              fontFamily: "var(--ttg-font-sans)",
            }}
          >
            View Our Work
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* Ticker — cream/white strip, navy text */}
      <div
        className="ttg-reveal relative z-10 border-t border-[var(--ttg-border)] py-6 px-6 lg:py-8 lg:px-16 flex flex-col md:flex-row md:flex-wrap md:items-center gap-6 md:gap-0 overflow-hidden"
        style={{
          animationDelay: "0.25s",
          background: "var(--ttg-bg-white)",
        }}
      >
        <span
          className="text-[12px] uppercase tracking-[0.14em] whitespace-nowrap md:mr-10 md:pr-10 md:border-r border-[var(--ttg-border)]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--ttg-muted)",
          }}
        >
          How we work
        </span>
        <div className="trust-ticker-wrap flex-1 min-w-0 min-h-[52px] overflow-hidden flex items-center">
          <div
            className="flex gap-0 whitespace-nowrap"
            style={{ animation: "trust-tickerRoll 30s linear infinite" }}
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <div
                key={i}
                aria-hidden={i >= TICKER_ITEMS.length ? true : undefined}
                className="flex items-center py-0 px-10 border-r border-[var(--ttg-border)] flex-shrink-0"
              >
                <span
                  className="text-[12px] tracking-[0.1em] uppercase leading-snug"
                  style={{
                    fontFamily: "var(--ttg-font-sans)",
                    color: "var(--ttg-navy)",
                    whiteSpace: "pre-line",
                  }}
                >
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
