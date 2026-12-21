"use client";

import * as React from "react";
import Link from "next/link";
import "./work-page.css";

export function WorkPageClient() {
  return (
    <div className="work-page relative min-h-screen">
      <section className="relative flex flex-col overflow-hidden px-6 pb-16 pt-36 lg:px-16 lg:pb-20 lg:pt-44">
        <p
          className="work-hero-eyebrow mb-7 text-[12px] uppercase tracking-[0.14em]"
          style={{
            color: "var(--work-accent)",
            fontFamily: "var(--ttg-font-sans)",
          }}
        >
          Our Work
        </p>
        <h1
          className="work-hero-title mb-8 text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-tight max-w-[900px]"
          style={{
            fontFamily: "var(--ttg-font-serif)",
            color: "var(--work-text)",
          }}
        >
          Engagements <span className="whitespace-nowrap">we do not</span>
          <br />
          <em className="italic" style={{ color: "var(--work-accent)" }}>
            publish by name.
          </em>
        </h1>

        <p
          className="work-hero-meta max-w-2xl text-sm leading-[1.7]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--work-muted)",
          }}
        >
          Client identity, screenshots, and production URLs are withheld.
          Architecture, metrics, and references are shared under NDA in a
          private briefing.
        </p>
      </section>

      <section
        className="flex flex-col gap-10 border-t border-[var(--work-border)] px-6 py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-16 lg:py-[100px]"
        style={{ borderColor: "var(--work-border)" }}
      >
        <div>
          <h2
            className="mb-4 text-[clamp(32px,4vw,52px)] leading-[1.05]"
            style={{
              fontFamily: "var(--ttg-font-serif)",
              color: "var(--work-text)",
            }}
          >
            Need detail on past work?
          </h2>
          <p
            className="max-w-[480px] text-sm leading-[1.7]"
            style={{ color: "var(--work-muted)" }}
          >
            We share references, architecture notes, and outcomes under mutual
            NDA, not on a public portfolio.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <Link href="/contact" className="ttg-btn-pill">
            Request a Private Briefing
          </Link>
          <Link
            href="/services"
            className="text-[12px] uppercase tracking-wider transition-colors hover:opacity-90"
            style={{
              fontFamily: "var(--ttg-font-sans)",
              color: "var(--work-muted)",
            }}
          >
            View All Capabilities →
          </Link>
        </div>
      </section>
    </div>
  );
}
