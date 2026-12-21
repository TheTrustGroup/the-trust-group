import * as React from "react";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts } from "@/lib/cms";
import { generateMetadata as generateSEOMetadata, generateArticle, generateBreadcrumbs } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArticleHeader,
  ArticleBody,
  MoreFromInsights,
  categoryName,
  formatArticleDate,
} from "@/components/blog/article-shell";

/** Render [text](url) links inside a line of article text. */
function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    const external = /^https?:\/\//.test(href);
    parts.push(
      external ? (
        <a
          key={m.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
          style={{ color: "var(--ttg-navy)" }}
        >
          {m[1]}
        </a>
      ) : (
        <Link
          key={m.index}
          href={href}
          className="underline underline-offset-4"
          style={{ color: "var(--ttg-navy)" }}
        >
          {m[1]}
        </Link>
      )
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  // Articles with their own page under app/blog/<slug> are excluded, so only one
  // route ever renders each article.
  const CUSTOM_PAGES = new Set([
    "why-enterprise-software-projects-take-twice-as-long",
    "defense-grade-engineering",
  ]);
  const { posts } = getBlogPosts();
  return posts
    .filter((post) => !CUSTOM_PAGES.has(post.slug))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPost(params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return generateSEOMetadata({
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post.publishedAt,
    author: post.author.name,
    url: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  const { posts } = getBlogPosts();
  // Article structured data
  const articleSchema = generateArticle({
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    authorName: post.author.name,
    url: `/blog/${post.slug}`,
  });

  // Breadcrumb structured data
  const breadcrumbs = generateBreadcrumbs([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${post.slug}` },
  ]);

  // Convert markdown-like content to HTML (simple conversion)
  const formatContent = (content: string) => {
    return content
      .split("\n\n")
      .map((paragraph, index) => {
        if (paragraph.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="ttg-serif mt-12 mb-4 text-[30px] leading-[1.15] tracking-[-0.01em]"
              style={{ color: "var(--ttg-navy)" }}
            >
              {paragraph.replace("## ", "")}
            </h2>
          );
        }
        if (paragraph.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="ttg-serif mt-8 mb-3 text-[23px] leading-[1.2]"
              style={{ color: "var(--ttg-navy)" }}
            >
              {paragraph.replace("### ", "")}
            </h3>
          );
        }
        if (paragraph.startsWith("- ")) {
          const items = paragraph
            .split("\n")
            .filter((line) => line.startsWith("- "))
            .map((line) => line.replace("- ", ""));
          return (
            <ul key={index} className="mb-6 ml-5 list-disc space-y-2 text-[17px] leading-[1.8]" style={{ color: "var(--ttg-muted)" }}>
              {items.map((item, i) => (
                <li key={i}>
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        }
        if (paragraph.trim() === "") {
          return null;
        }
        return (
          <p key={index} className="mb-6 text-[17px] leading-[1.8]" style={{ color: "var(--ttg-muted)" }}>
            {renderInline(paragraph)}
          </p>
        );
      })
      .filter(Boolean);
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <div className="min-h-screen" style={{ background: "var(--ttg-bg)" }}>
        <ArticleHeader
          eyebrow={categoryName(post.category)}
          title={post.title}
          meta={[
            post.author.name,
            formatArticleDate(post.publishedAt),
            post.readTime ? `${post.readTime} min read` : "",
          ]}
        />
        <ArticleBody>
          <article>{formatContent(post.content)}</article>
        </ArticleBody>
        <MoreFromInsights
          posts={posts
            .filter((p) => p.id !== post.id)
            .slice(0, 3)
            .map((p) => ({ slug: p.slug, title: p.title, category: p.category }))}
        />
      </div>
    </>
  );
}
