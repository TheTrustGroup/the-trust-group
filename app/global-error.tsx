"use client";

import { TrustMark } from "@/components/trust-mark";
import { useErrorReference } from "@/components/ttg/error-state";

/**
 * The whole site failed to render, so nothing from the root layout is available.
 * Deliberately self-contained: inline styles and its own font link, no shared CSS or
 * next/font imports (sharing those with the root layout made the build emit a stylesheet
 * as a script on every page).
 */
const NAVY = "#1a1f2e";
const MUTED = "#5f6474";
const BG = "#f5f3f0";
const BORDER = "#e5e3df";
const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const SANS = "Jost, 'Helvetica Neue', Arial, sans-serif";
const SUPPORT_EMAIL = "info@thetrustgroupsolutions.com";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const reference = useErrorReference(error);
  return (
    <html lang="en">
      <head>
        <title>The Trust Group</title>
        <meta name="robots" content="noindex" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&family=Jost:wght@400&display=swap"
        />
      </head>
      <body style={{ margin: 0, background: BG, color: NAVY, fontFamily: SANS, WebkitFontSmoothing: "antialiased" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            height: 72,
            padding: "0 clamp(24px, 4.5vw, 64px)",
            background: "#ffffff",
            borderBottom: `1px solid ${BORDER}`,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <TrustMark size={34} tone="gold-gradient-deep" />
            <span
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                fontSize: 18,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: NAVY,
              }}
            >
              The Trust Group
            </span>
          </span>
        </header>
        <main
          style={{
            minHeight: "70vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "128px clamp(24px, 4.5vw, 64px)",
            boxSizing: "border-box",
          }}
        >
          <h1
            style={{
              fontFamily: SERIF,
              fontWeight: 500,
              fontSize: "clamp(40px, 5vw, 72px)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              margin: "0 0 24px",
              textWrap: "balance",
            }}
          >
            The site is temporarily unavailable.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.75, color: MUTED, margin: "0 0 48px", maxWidth: 520 }}>
            Please try again in a moment.
          </p>
          <div>
            <button
              type="button"
              onClick={reset}
              style={{
                fontFamily: SANS,
                fontSize: 14,
                color: "#ffffff",
                background: NAVY,
                border: "none",
                borderRadius: 100,
                padding: "14px 28px",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </div>
          {reference && (
            <p
              style={{
                marginTop: 64,
                paddingTop: 24,
                borderTop: `1px solid ${BORDER}`,
                maxWidth: 520,
                fontSize: 13,
                lineHeight: 1.7,
                color: MUTED,
              }}
            >
              <span style={{ color: NAVY, letterSpacing: "0.08em" }}>Reference {reference}</span>
              <br />
              If this continues, quote this reference to{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Site reference ${reference}`)}`}
                style={{ color: NAVY }}
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
