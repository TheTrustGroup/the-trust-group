import Link from "next/link";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/cms";
import { generateMetadata } from "@/lib/seo";
import { categoryName, formatArticleDate } from "@/components/blog/article-shell";

export const metadata: Metadata = generateMetadata({
  title: "Insights",
  description:
    "Engineering perspectives on AI systems, enterprise software, defense technology, and what it takes to build systems that last.",
  keywords: ["insights", "AI", "software engineering", "enterprise software"],
  url: "/blog",
});

/** Insights: a plain list on the site grid. Four articles need no search, filters or tags. */
export default function BlogPage() {
  const posts = [...getBlogPosts().posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--ttg-bg)" }}>
      <section className="px-6 pb-16 pt-36 lg:px-16 lg:pb-20 lg:pt-44">
        <h1
          className="ttg-serif mb-6 text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-[-0.02em]"
          style={{ color: "var(--ttg-navy)" }}
        >
          Insights
        </h1>
        <p
          className="max-w-[560px] text-[15px] leading-[1.75]"
          style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
        >
          Engineering perspectives on building systems that last.
        </p>
      </section>

      <section className="px-6 pb-24 lg:px-16 lg:pb-32">
        <ul className="m-0 list-none border-t border-[var(--ttg-border)] p-0">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-[var(--ttg-border)]">
              <Link
                href={`/blog/${post.slug}`}
                className="grid grid-cols-1 gap-4 py-10 no-underline md:grid-cols-12 md:gap-8 md:py-12"
              >
                <p
                  className="text-[12px] uppercase leading-[1.8] tracking-[0.14em] md:col-span-3"
                  style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
                >
                  {categoryName(post.category)}
                  <br />
                  {formatArticleDate(post.publishedAt)}
                </p>
                <div className="md:col-span-7">
                  <h2
                    className="ttg-serif mb-4 text-[clamp(24px,2.5vw,32px)] leading-[1.15]"
                    style={{ color: "var(--ttg-navy)" }}
                  >
                    {post.title}
                  </h2>
                  <p
                    className="max-w-[620px] text-[15px] leading-[1.7]"
                    style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-muted)" }}
                  >
                    {post.excerpt}
                  </p>
                </div>
                <p
                  className="whitespace-nowrap text-[12px] uppercase tracking-[0.1em] md:col-span-2 md:text-right"
                  style={{ fontFamily: "var(--ttg-font-sans)", color: "var(--ttg-navy)" }}
                >
                  Read <span aria-hidden>→</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
