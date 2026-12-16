"use client";

import { Jost, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "./ttg-design.css";
import { TrustMark } from "@/components/trust-mark";
import { ErrorState, useErrorReference } from "@/components/ttg/error-state";

const ttgJost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ttg-jost",
  display: "swap",
});

const ttgCormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-ttg-cormorant",
  display: "swap",
});

/** The whole site failed to render. Self-contained: no nav or footer, so the brand is carried here. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const reference = useErrorReference(error);
  return (
    <html lang="en" className={`${ttgJost.variable} ${ttgCormorant.variable}`}>
      <body className="font-sans antialiased" style={{ background: "var(--ttg-bg)" }}>
        <header className="ttg-nav" style={{ position: "static" }}>
          <span className="ttg-nav__logo">
            <TrustMark size={34} tone="gold-gradient-deep" className="ttg-nav__mark" />
            <span className="ttg-nav__wordmark">The Trust Group</span>
          </span>
        </header>
        <main>
          <ErrorState
            title="The site is temporarily unavailable."
            body="Please try again in a moment."
            reference={reference}
            onRetry={reset}
            showHome={false}
          />
        </main>
      </body>
    </html>
  );
}
