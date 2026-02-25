"use client";

import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { Building2, Package, Calendar, Palette, Users, TrendingUp } from "lucide-react";

const offers = [
  {
    icon: Building2,
    title: "Partenariats commerciaux",
    description:
      "Collaborations avec librairies, boutiques et espaces culturels. Approvisionnement régulier et conditions avantageuses.",
    target: "Librairies & Boutiques",
  },
  {
    icon: Package,
    title: "Vente en gros",
    description:
      "Volumes importants de manga, comics et produits dérivés pour revendeurs. Catalogue étendu et prix compétitifs.",
    target: "Revendeurs",
  },
  {
    icon: Calendar,
    title: "Animation événementielle",
    description:
      "Organisation d'événements manga/comics pour vos salons, conventions ou team buildings. Stands clés en main.",
    target: "Organisateurs d'événements",
  },
  {
    icon: Palette,
    title: "Merchandising personnalisé",
    description:
      "Création de sélections thématiques et goodies personnalisés pour vos besoins spécifiques.",
    target: "Entreprises & CE",
  },
  {
    icon: Users,
    title: "Comités d'entreprise",
    description:
      "Offres spéciales CE : cartes cadeaux, sélections de Noël, animations en entreprise, coffrets manga.",
    target: "CE & RH",
  },
  {
    icon: TrendingUp,
    title: "Conseil & Expertise",
    description:
      "Consulting pour collections, estimation de raretés, aide à la constitution de fonds de librairie spécialisé.",
    target: "Collectionneurs & Pros",
  },
];

export function OffersGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {offers.map((offer, i) => (
        <AnimatedCard key={offer.title} index={i}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <offer.icon size={20} className="text-accent" />
            </div>
            <span className="text-xs px-2 py-1 bg-yellow/10 text-yellow rounded-full font-medium">
              {offer.target}
            </span>
          </div>
          <h3 className="font-bold mb-2">{offer.title}</h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {offer.description}
          </p>
        </AnimatedCard>
      ))}
    </div>
  );
}
