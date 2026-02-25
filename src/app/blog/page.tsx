import { Metadata } from "next";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/blog-data";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

export const metadata: Metadata = createMetadata({
  title: "Blog | Actualités Manga, Comics & Pokémon",
  description:
    "Le blog du Coin des Héros : actualités manga, guides Pokémon TCG, sélections comics et conseils d'experts. Votre source d'infos geek à Dijon.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Le <span className="gradient-text">Blog</span> des Héros
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Guides, sélections et actualités par notre équipe de passionnés.
            Manga, comics, Pokémon : on décrypte tout.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle
            title="Derniers articles"
            subtitle="Nos guides et sélections pour les passionnés de culture pop."
          />

          <div className="space-y-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block group"
              >
                <article className="bg-surface border border-border rounded-2xl p-6 md:p-8 hover:border-accent/30 transition-all duration-300">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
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

                  <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-text-secondary leading-relaxed mb-4">
                    {post.description}
                  </p>

                  <span className="inline-flex items-center gap-1 text-accent font-medium text-sm group-hover:gap-2 transition-all">
                    Lire l&apos;article
                    <ArrowRight size={16} />
                  </span>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 section-gradient">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Envie de plus de contenu ?
          </h2>
          <p className="text-text-secondary mb-6">
            Inscrivez-vous à notre newsletter pour recevoir nos prochains articles,
            sélections et bons plans directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
            <button className="px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-all cursor-pointer">
              S&apos;inscrire
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
