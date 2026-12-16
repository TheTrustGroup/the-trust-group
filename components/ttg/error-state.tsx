"use client";

import * as React from "react";
import Link from "next/link";

/**
 * Error states. Posture: an error is a trust moment, so it is handled the way the
 * systems we build handle a fault: contained, stated plainly, recoverable.
 * Never show stack traces, file paths, internal names or anything about
 * engagements under NDA. Show a short reference instead.
 */

const SUPPORT_EMAIL = "info@thetrustgroupsolutions.com";

/** Short reference a visitor can quote. Uses the server digest (searchable in Vercel logs) when present. */
export function useErrorReference(error: Error & { digest?: string }) {
  const [reference, setReference] = React.useState<string>("");

  React.useEffect(() => {
    const source =
      error.digest ??
      `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const raw = source.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(-8).padStart(8, "0");
    const ref = `${raw.slice(0, 4)}-${raw.slice(4)}`;
    setReference(ref);

    // Visible to the team in the browser console and, if analytics is enabled, as an exception event.
    console.error(`[TTG] Reference ${ref}`, error);
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "exception", {
      description: `${ref} ${error.message}`.slice(0, 150),
      fatal: true,
    });
  }, [error]);

  return reference;
}

interface ErrorStateProps {
  eyebrow?: string;
  title: string;
  body: string;
  reference?: string;
  onRetry?: () => void;
  /** Show the secondary "Return home" link. */
  showHome?: boolean;
}

export function ErrorState({ eyebrow, title, body, reference, onRetry, showHome = true }: ErrorStateProps) {
  return (
    <section
      className="ttg-section flex min-h-[70vh] flex-col justify-center px-6 py-32 lg:px-16"
      style={{ background: "var(--ttg-bg)" }}
      aria-labelledby="error-heading"
    >
      {eyebrow && (
        <p
          className="mb-6 text-[12px] uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
        >
          {eyebrow}
        </p>
      )}
      <h1
        id="error-heading"
        className="ttg-serif mb-6 text-[clamp(40px,5vw,72px)] leading-[1] tracking-[-0.02em]"
        style={{ color: "var(--ttg-navy)" }}
      >
        {title}
      </h1>
      <p
        className="mb-12 max-w-[520px] text-[15px] leading-[1.75]"
        style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
      >
        {body}
      </p>
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        {onRetry && (
          <button type="button" onClick={onRetry} className="ttg-btn-pill whitespace-nowrap">
            Try again
          </button>
        )}
        {showHome && (
          <Link
            href="/"
            className="whitespace-nowrap text-[13px] uppercase tracking-[0.1em] no-underline"
            style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-navy)" }}
          >
            Return home <span aria-hidden>→</span>
          </Link>
        )}
      </div>
      {reference && (
        <p
          className="mt-16 max-w-[520px] border-t pt-6 text-[13px] leading-[1.7]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--ttg-muted)",
            borderColor: "var(--ttg-border)",
          }}
        >
          <span style={{ color: "var(--ttg-navy)", letterSpacing: "0.08em" }}>
            Reference {reference}
          </span>
          <br />
          If this continues, quote this reference to{" "}
          <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Site reference ${reference}`)}`} style={{ color: "var(--ttg-navy)" }}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      )}
    </section>
  );
}
