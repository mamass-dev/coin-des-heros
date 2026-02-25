import { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ServicesGrid } from "@/components/b2c/ServicesGrid";
import { ReserveForm } from "@/components/b2c/ReserveForm";

export const metadata: Metadata = createMetadata({
  title: "Passionnés | Services Manga, Comics & Pokémon",
  description:
    "Découvrez tous nos services pour les passionnés : conseil personnalisé, réservation, alertes sorties, import Japon, tournois Pokémon et événements communautaires à Dijon.",
  path: "/passionnes",
});

export default function PassionnesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            Pour les <span className="gradient-text">Passionnés</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Tous nos services pensés pour vous offrir la meilleure expérience manga,
            comics et Pokémon à Dijon.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Nos services"
            subtitle="Tout ce dont un passionné de culture pop a besoin, sous un même toit."
          />
          <ServicesGrid />
        </div>
      </section>

      {/* Univers détaillés */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Plongez dans nos univers"
            subtitle="Chaque univers est une passion. Découvrez ce qui vous attend en boutique."
            accent="yellow"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface border border-border rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3 text-accent">Manga & Anime</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                De Naruto à Jujutsu Kaisen, de One Piece à Chainsaw Man. Notre rayon manga couvre tous les genres :
                shonen, seinen, shojo, josei et même les mangaka indépendants. On suit les sorties japonaises de près
                pour vous proposer les nouveautés dès leur publication française.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Notre coup de cœur du moment ? Les éditions deluxe de Berserk et les coffrets
                collector Slam Dunk. Demandez conseil à notre équipe, on adore recommander des pépites !
              </p>
            </div>
            <div className="bg-surface border border-border rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3 text-yellow">Comics Américains</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Marvel, DC, Image Comics, Dark Horse, IDW... Les univers de super-héros et les graphic novels
                les plus marquants. Single issues, TPB, omnibus et éditions absolues.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Batman, Spider-Man, X-Men mais aussi Saga, Invincible, The Walking Dead.
                On reçoit les sorties US en VO et les traductions françaises. Notre rayon indé est aussi
                particulièrement fourni pour les amateurs d'auteurs comme Jeff Lemire ou Brian K. Vaughan.
              </p>
            </div>
            <div className="bg-surface border border-border rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3 text-accent">Pokémon TCG</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Boosters, displays, ETB, decks de combat, tins et produits spéciaux. On reçoit toutes les extensions
                dès leur sortie. Notre vitrine de cartes à l'unité propose des rares, ultra-rares, alt art et
                cartes gradées PSA/CGC.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Rejoignez nos tournois hebdomadaires chaque samedi ! Tous niveaux acceptés, de l'amateur au
                compétiteur. Des lots exclusifs sont à gagner chaque semaine.
              </p>
            </div>
            <div className="bg-surface border border-border rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3 text-yellow">Figurines & Collector</h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                Banpresto, Bandai, Good Smile Company, Kotobukiya... Nos figurines sont sélectionnées
                avec soin. De la prize figure accessible à la statue haut de gamme.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Coffrets collector, artbooks, éditions limitées numérotées : notre section collector
                ravira les fans les plus exigeants. On peut aussi sourcer des pièces spécifiques sur demande.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Réservation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Réservez ou contactez-nous"
            subtitle="Un tome à réserver ? Une question ? On vous répond rapidement."
          />
          <ReserveForm />
        </div>
      </section>
    </>
  );
}
