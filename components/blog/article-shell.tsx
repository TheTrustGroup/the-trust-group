import * as React from "react";
import Link from "next/link";

/**
 * One reading layout for every Insights article, matching the legal and security pages:
 * a single 720 px column centred on the page, no pills, no icons, no sidebar.
 */

const CATEGORY_NAMES: Record<string, string> = {
  robotics: "Robotics & Physical AI",
  technology: "Technology",
  business: "Business",
};

export function categoryName(slug: string) {
  return CATEGORY_NAMES[slug] ?? slug;
}

export function formatArticleDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

interface ArticleHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  meta: string[];
}

export function ArticleHeader({ eyebrow, title, lede, meta }: ArticleHeaderProps) {
  return (
    <header className="px-6 pt-36 lg:px-16 lg:pt-44">
      <div className="mx-auto max-w-[720px] border-b border-[var(--ttg-border)] pb-12">
        <Link
          href="/blog"
          className="mb-12 inline-block text-[12px] uppercase tracking-[0.14em] no-underline"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
        >
          <span aria-hidden>←</span> Insights
        </Link>
        <p
          className="mb-6 text-[12px] uppercase tracking-[0.14em]"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
        >
          {eyebrow}
        </p>
        <h1
          className="ttg-serif mb-8 text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em]"
          style={{ color: "var(--ttg-navy)" }}
        >
          {title}
        </h1>
        {lede && (
          <p
            className="mb-8 text-[17px] leading-[1.7]"
            style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
          >
            {lede}
          </p>
        )}
        <p
          className="text-[13px] tracking-[0.02em]"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
        >
          {meta.filter(Boolean).join("  ·  ")}
        </p>
      </div>
    </header>
  );
}

export function ArticleBody({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-6 pb-24 pt-12 lg:px-16 lg:pb-32">
      <div className="mx-auto max-w-[720px]">{children}</div>
    </div>
  );
}

interface MoreArticle {
  slug: string;
  title: string;
  category: string;
}

export function MoreFromInsights({ posts }: { posts: MoreArticle[] }) {
  if (!posts.length) return null;
  return (
    <section className="border-t border-[var(--ttg-border)] px-6 py-20 lg:px-16">
      <div className="mx-auto max-w-[720px]">
        <p
          className="mb-8 text-[12px] uppercase tracking-[0.14em]"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
        >
          More from Insights
        </p>
        <ul className="m-0 list-none border-t border-[var(--ttg-border)] p-0">
          {posts.map((p) => (
            <li key={p.slug} className="border-b border-[var(--ttg-border)]">
              <Link href={`/blog/${p.slug}`} className="block py-6 no-underline">
                <span
                  className="mb-2 block text-[12px] uppercase tracking-[0.14em]"
                  style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
                >
                  {categoryName(p.category)}
                </span>
                <span className="ttg-serif block text-[24px] leading-[1.2]" style={{ color: "var(--ttg-navy)" }}>
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
