"use client";

import * as React from "react";
import Link from "next/link";
import {
  WORK_ENGAGEMENTS,
  type WorkEngagement,
} from "@/data/work-engagements";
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
          Anonymous industry summaries only. Client identity, screenshots, and
          production URLs are withheld. Architecture, metrics, and references
          are shared under NDA in a private briefing.
        </p>
      </section>

      <section className="px-6 pb-16 lg:px-16 lg:pb-24">
        <ul className="m-0 list-none border-t border-[var(--work-border)] p-0">
          {WORK_ENGAGEMENTS.map((eng) => (
            <WorkRow key={eng.id} engagement={eng} />
          ))}
          <DivisionRow />
        </ul>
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

function WorkRow({ engagement }: { engagement: WorkEngagement }) {
  const {
    index,
    classified,
    industry,
    title,
    description,
    tags,
    ndaCtaText,
    pipeline,
  } = engagement;

  return (
    <li
      className="grid grid-cols-1 gap-6 border-b border-[var(--work-border)] py-10 md:grid-cols-12 md:gap-8 md:py-12"
    >
      <div className="md:col-span-2">
        <span
          className="text-[12px] tracking-[0.1em]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--work-muted)",
          }}
        >
          {index}
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="border px-2.5 py-1 text-[12px] uppercase tracking-[0.1em]"
              style={{
                fontFamily: "var(--ttg-font-sans)",
                borderColor:
                  tag === "Classified"
                    ? "rgba(26, 31, 46, 0.2)"
                    : "var(--work-border)",
                color: "var(--work-muted)",
                background: "var(--work-tag-bg)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="md:col-span-7">
        <p
          className="mb-2 text-[12px] uppercase tracking-[0.14em]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--work-accent)",
          }}
        >
          {industry}
        </p>
        <h2
          className="mb-4 text-[clamp(22px,2.5vw,32px)] leading-[1.1]"
          style={{
            fontFamily: "var(--ttg-font-serif)",
            color: "var(--work-text)",
          }}
        >
          {title}
        </h2>
        <p
          className="text-[14px] leading-[1.7] max-w-[560px]"
          style={{ color: "var(--work-muted)" }}
        >
          {description}
        </p>
        {classified && (
          <p
            className="mt-4 text-[12px] uppercase tracking-[0.1em]"
            style={{
              fontFamily: "var(--ttg-font-sans)",
              color: "var(--work-muted)",
            }}
          >
            Details available under NDA only
          </p>
        )}
        {pipeline && !classified && (
          <p
            className="mt-4 text-[12px] uppercase tracking-[0.1em]"
            style={{
              fontFamily: "var(--ttg-font-sans)",
              color: "var(--work-muted)",
            }}
          >
            Active delivery, not a completed case study
          </p>
        )}
      </div>

      <div className="md:col-span-3 md:flex md:items-start md:justify-end">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] transition-opacity hover:opacity-70"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            color: "var(--work-accent)",
          }}
        >
          {ndaCtaText ?? "Request Briefing Under NDA"}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </li>
  );
}

/** Trust Dynamics: the autonomous systems division. Briefing only, no public summaries. */
function DivisionRow() {
  return (
    <li className="grid grid-cols-1 gap-6 border-b border-[var(--work-border)] py-10 md:grid-cols-12 md:gap-8 md:py-12">
      <div className="md:col-span-2">
        <span
          className="border px-2.5 py-1 text-[12px] uppercase tracking-[0.1em]"
          style={{
            fontFamily: "var(--ttg-font-sans)",
            borderColor: "var(--work-border)",
            color: "var(--work-muted)",
            background: "var(--work-tag-bg)",
          }}
        >
          Division
        </span>
      </div>
      <div className="md:col-span-7">
        <p
          className="mb-2 text-[12px] uppercase tracking-[0.14em]"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--work-accent)" }}
        >
          Trust Dynamics
        </p>
        <h2
          className="mb-4 text-[clamp(22px,2.5vw,32px)] leading-[1.1]"
          style={{ fontFamily: "var(--ttg-font-serif)", color: "var(--work-text)" }}
        >
          Autonomous systems engagements
        </h2>
        <p className="text-[14px] leading-[1.7] max-w-[560px]" style={{ color: "var(--work-muted)" }}>
          Shared by private briefing only.
        </p>
      </div>
      <div className="md:col-span-3 md:flex md:items-start md:justify-end">
        <Link
          href="/trust-dynamics"
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] transition-opacity hover:opacity-70"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--work-accent)" }}
        >
          Trust Dynamics
          <span aria-hidden>→</span>
        </Link>
      </div>
    </li>
  );
}
