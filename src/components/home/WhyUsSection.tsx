"use client";

import { SectionTitle } from "@/components/shared/SectionTitle";
import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { Heart, BookOpen, Star, Users, Truck, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Passion authentique",
    description:
      "Chaque membre de notre équipe est un passionné. On ne vend pas juste des livres, on partage notre amour de la culture pop.",
    color: "text-accent",
  },
  {
    icon: BookOpen,
    title: "Sélection experte",
    description:
      "Plus de 5000 références soigneusement choisies. Mangas, comics, BD, cartes Pokémon, figurines et éditions collector.",
    color: "text-yellow",
  },
  {
    icon: Star,
    title: "Éditions rares",
    description:
      "Accès exclusif aux éditions limitées, imports japonais et pièces collector introuvables ailleurs à Dijon.",
    color: "text-accent",
  },
  {
    icon: Users,
    title: "Communauté vivante",
    description:
      "Tournois Pokémon, soirées lecture manga, dédicaces d'artistes... Notre boutique est un lieu de rencontre pour passionnés.",
    color: "text-yellow",
  },
  {
    icon: Truck,
    title: "Import direct",
    description:
      "Réseau d'import direct du Japon et des USA pour vous proposer les dernières nouveautés avant tout le monde.",
    color: "text-accent",
  },
  {
    icon: ShieldCheck,
    title: "Conseil personnalisé",
    description:
      "Besoin d'une recommandation ? Nos experts vous guident selon vos goûts pour trouver votre prochaine pépite.",
    color: "text-yellow",
  },
];

export function WhyUsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Pourquoi Le Coin des Héros ?"
          subtitle="Bien plus qu'une librairie, une expérience unique pour les passionnés de manga, comics et Pokémon à Dijon."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <AnimatedCard key={reason.title} index={i}>
              <reason.icon size={32} className={`${reason.color} mb-4`} />
              <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {reason.description}
              </p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
