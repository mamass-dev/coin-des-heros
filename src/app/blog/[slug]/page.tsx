import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, getPostBySlug } from "@/lib/blog-data";
import { createMetadata } from "@/lib/metadata";
import { getBlogPostSchema, getFAQSchema } from "@/lib/structured-data";
import { Calendar, Clock, Tag, ArrowLeft, ChevronRight } from "lucide-react";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const blogSchema = getBlogPostSchema({
    title: post.title,
    description: post.description,
    slug: post.slug,
    datePublished: post.date,
  });

  const faqSchema = post.faqs.length > 0 ? getFAQSchema(post.faqs) : null;

  // Parse markdown-ish content to HTML sections
  const sections = post.content.split("\n\n").map((paragraph, i) => {
    if (paragraph.startsWith("### ")) {
      return (
        <h3
          key={i}
          className="text-xl font-bold mt-8 mb-3 text-text"
        >
          {paragraph.replace("### ", "")}
        </h3>
      );
    }
    if (paragraph.startsWith("## ")) {
      return (
        <h2
          key={i}
          className="text-2xl font-bold mt-10 mb-4 text-text"
        >
          {paragraph.replace("## ", "")}
        </h2>
      );
    }
    if (paragraph.startsWith("- ")) {
      const items = paragraph.split("\n").map((item) => item.replace(/^- /, ""));
      return (
        <ul key={i} className="list-disc list-inside space-y-1 mb-4 text-text-secondary">
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
          ))}
        </ul>
      );
    }
    if (paragraph.startsWith("1. ")) {
      const items = paragraph.split("\n").map((item) => item.replace(/^\d+\. /, ""));
      return (
        <ol key={i} className="list-decimal list-inside space-y-1 mb-4 text-text-secondary">
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
          ))}
        </ol>
      );
    }
    if (paragraph.startsWith("*") && paragraph.endsWith("*")) {
      return (
        <p
          key={i}
          className="text-sm italic text-text-secondary mb-4"
          dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(paragraph) }}
        />
      );
    }
    return (
      <p
        key={i}
        className="text-text-secondary leading-relaxed mb-4"
        dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(paragraph) }}
      />
    );
  });

  // Find related posts
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Breadcrumb */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-text-secondary">
            <Link href="/" className="hover:text-accent transition-colors">
              Accueil
            </Link>
            <ChevronRight size={14} />
            <Link href="/blog" className="hover:text-accent transition-colors">
              Blog
            </Link>
            <ChevronRight size={14} />
            <span className="text-text truncate">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="flex items-center gap-1.5 text-sm text-accent font-medium">
                <Tag size={14} />
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-text-secondary">
                <Calendar size={14} />
                {new Date(post.date).toLocaleDateString("fr-FR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-text-secondary">
                <Clock size={14} />
                {post.readTime} de lecture
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-4">
              {post.title}
            </h1>

            <p className="text-lg text-text-secondary leading-relaxed">
              {post.description}
            </p>
          </header>

          {/* Content */}
          <div className="prose-custom">{sections}</div>

          {/* FAQ */}
          {post.faqs.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold mb-6">
                Questions fréquentes
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="bg-surface border border-border rounded-xl p-6"
                  >
                    <h3 className="font-bold mb-2">{faq.question}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-10 border-t border-border">
              <h2 className="text-2xl font-bold mb-6">Articles similaires</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="block group"
                  >
                    <div className="bg-surface border border-border rounded-xl p-6 hover:border-accent/30 transition-all">
                      <span className="text-xs text-accent font-medium">
                        {related.category}
                      </span>
                      <h3 className="font-bold mt-1 mb-2 group-hover:text-accent transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                      <p className="text-text-secondary text-sm line-clamp-2">
                        {related.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Back */}
          <div className="mt-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all font-medium"
            >
              <ArrowLeft size={18} />
              Retour au blog
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

function formatInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-text font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-accent hover:underline">$1</a>');
}
