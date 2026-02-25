import { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { OffersGrid } from "@/components/b2b/OffersGrid";
import { B2BForm } from "@/components/b2b/B2BForm";
import { CTAButton } from "@/components/shared/CTAButton";

export const metadata: Metadata = createMetadata({
  title: "Professionnels | Partenariats & Vente en Gros",
  description:
    "Le Coin des Héros accompagne les professionnels : partenariats commerciaux, vente en gros manga/comics, animation événementielle, comités d'entreprise à Dijon.",
  path: "/professionnels",
});

export default function ProfessionnelsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Offres <span className="gradient-text">Professionnelles</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            Librairies, revendeurs, comités d&apos;entreprise, organisateurs d&apos;événements :
            nous avons des solutions adaptées à vos besoins.
          </p>
          <CTAButton href="#demande" variant="primary" size="lg">
            Faire une demande
          </CTAButton>
        </div>
      </section>

      {/* Offres */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Nos offres B2B"
            subtitle="Des solutions sur mesure pour chaque type de professionnel."
          />
          <OffersGrid />
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Pourquoi travailler avec nous ?"
            subtitle="Un partenaire fiable, passionné et connecté au marché."
            accent="yellow"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface border border-border rounded-2xl p-8 text-center">
              <p className="text-4xl font-black text-accent mb-2">5000+</p>
              <p className="font-bold mb-2">Références catalogue</p>
              <p className="text-text-secondary text-sm">
                Manga, comics, BD, Pokémon, figurines et produits dérivés.
                Un catalogue large et constamment renouvelé.
              </p>
            </div>
            <div className="bg-surface border border-border rounded-2xl p-8 text-center">
              <p className="text-4xl font-black text-yellow mb-2">48h</p>
              <p className="font-bold mb-2">Réponse garantie</p>
              <p className="text-text-secondary text-sm">
                Chaque demande professionnelle est traitée sous 48h maximum.
                Un interlocuteur dédié pour votre projet.
              </p>
            </div>
            <div className="bg-surface border border-border rounded-2xl p-8 text-center">
              <p className="text-4xl font-black text-accent mb-2">100%</p>
              <p className="font-bold mb-2">Sur mesure</p>
              <p className="text-text-secondary text-sm">
                Chaque offre est adaptée à vos besoins spécifiques. Volumes,
                budgets, délais : on s&apos;adapte à vous.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section id="demande" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Faites votre demande"
            subtitle="Décrivez votre projet, nous vous recontactons rapidement."
          />
          <B2BForm />
        </div>
      </section>
    </>
  );
}
