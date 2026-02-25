import { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { CTAButton } from "@/components/shared/CTAButton";
import { Heart, Target, Users, Lightbulb, Award, BookOpen } from "lucide-react";

export const metadata: Metadata = createMetadata({
  title: "À Propos | Notre Histoire & Nos Valeurs",
  description:
    "Découvrez l'histoire de Maxime et du Coin des Héros, librairie indépendante spécialisée manga, comics et Pokémon à Dijon. Passion, communauté et expertise.",
  path: "/a-propos",
});

const values = [
  {
    icon: Heart,
    title: "Passion authentique",
    description: "Chaque recommandation vient du cœur. On lit, on joue, on collectionne. C'est notre ADN.",
  },
  {
    icon: Target,
    title: "Expertise pointue",
    description: "Des années d'immersion dans la culture manga, comics et Pokémon. On connaît chaque série, chaque édition.",
  },
  {
    icon: Users,
    title: "Communauté d'abord",
    description: "La boutique est un lieu de rencontre. Tournois, événements, discussions : les fans se retrouvent ici.",
  },
  {
    icon: Lightbulb,
    title: "Découverte",
    description: "Notre mission : vous faire découvrir des œuvres incroyables que vous n'auriez jamais trouvées seul.",
  },
  {
    icon: Award,
    title: "Qualité & confiance",
    description: "Produits authentiques, état impeccable, prix justes. Votre satisfaction est notre priorité absolue.",
  },
  {
    icon: BookOpen,
    title: "Indépendance",
    description: "Aucune chaîne, aucun actionnaire. Nos choix sont dictés par la passion, pas par des objectifs commerciaux.",
  },
];

export default function AProposPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Notre <span className="gradient-text">Histoire</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Comment une passion dévorante pour les mangas, les comics et Pokémon
            est devenue la librairie de référence à Dijon.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <SectionTitle title="L'histoire de Maxime" accent="yellow" />

          <div className="space-y-6 text-text-secondary leading-relaxed">
            <p>
              Tout commence avec un gamin de Dijon qui dévore ses premiers tomes de Dragon Ball
              dans sa chambre. Maxime grandit bercé par les mangas, fasciné par les comics américains
              et accro aux cartes Pokémon. Ce qui n&apos;est qu&apos;un hobby devient rapidement une obsession
              joyeuse : comprendre les univers, connaître les éditeurs, suivre les artistes,
              traquer les éditions rares.
            </p>

            <p>
              Après des années à collectionner, à fréquenter les conventions et à conseiller ses amis
              (&quot;Lis Vinland Saga, fais-moi confiance&quot;), une évidence s&apos;impose : Dijon mérite
              une vraie librairie spécialisée. Pas une grande surface avec un rayon manga perdu entre
              les best-sellers. Non. Un lieu pensé par un passionné, pour les passionnés.
            </p>

            <p>
              <span className="text-text font-semibold">Le Coin des Héros</span> ouvre ses portes
              en 2024, au cœur du centre-ville historique de Dijon. Dès le premier jour, la promesse
              est claire : une sélection pointue, des conseils authentiques, et une communauté vivante.
              Les tournois Pokémon du samedi, les soirées manga, les dédicaces... La boutique devient
              rapidement un lieu de rendez-vous incontournable.
            </p>

            <p>
              Aujourd&apos;hui, Le Coin des Héros c&apos;est plus de 5000 références, un réseau d&apos;import
              direct du Japon et des USA, une communauté de 500+ fidèles et une note de 4.9/5
              sur Google. Mais surtout, c&apos;est un endroit où chaque visiteur repart avec le sourire
              — et souvent avec une pile de mangas sous le bras.
            </p>

            <p className="text-text font-medium italic border-l-4 border-accent pl-6 py-2">
              &quot;Mon rêve était simple : créer l&apos;endroit où j&apos;aurais voulu passer mon adolescence.
              Un coin où les héros des mangas, des comics et de Pokémon sont chez eux.
              Et leurs fans aussi.&quot;
              <br />
              <span className="text-accent not-italic">— Maxime, fondateur</span>
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Nos valeurs"
            subtitle="Ce qui guide chacune de nos décisions au quotidien."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-surface border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors"
              >
                <value.icon size={28} className="text-accent mb-3" />
                <h3 className="font-bold mb-2">{value.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            Envie de nous rencontrer ?
          </h2>
          <p className="text-text-secondary mb-8 text-lg">
            Poussez la porte, on est toujours contents de discuter manga, comics et Pokémon
            avec des passionnés.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <CTAButton
              href="https://maps.google.com/?q=Le+Coin+des+Heros+Dijon"
              variant="primary"
              size="lg"
              external
            >
              Venir en boutique
            </CTAButton>
            <CTAButton href="/passionnes#contact" variant="outline" size="lg">
              Nous écrire
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
