"use client";

import { AnimatedCard } from "@/components/shared/AnimatedCard";
import {
  BookOpen,
  Bell,
  Gift,
  Search,
  Truck,
  Shield,
  Sparkles,
  CalendarCheck,
} from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "Conseil personnalisé",
    description:
      "Nos experts analysent vos goûts et vous recommandent des séries sur mesure. Shonen, seinen, comics, BD... on trouve toujours la perle rare.",
  },
  {
    icon: Bell,
    title: "Alertes sorties",
    description:
      "Inscrivez-vous pour être prévenu dès la sortie de vos séries préférées. Plus jamais de tome manqué !",
  },
  {
    icon: Gift,
    title: "Réservation & pré-commande",
    description:
      "Réservez vos prochaines sorties, éditions limitées et coffrets avant tout le monde. Retrait en boutique garanti.",
  },
  {
    icon: Search,
    title: "Recherche de raretés",
    description:
      "Un tome introuvable ? Un artbook épuisé ? Notre réseau nous permet de dénicher les pièces les plus rares.",
  },
  {
    icon: Truck,
    title: "Import Japon & USA",
    description:
      "Accédez aux éditions originales japonaises et américaines grâce à notre service d'import direct.",
  },
  {
    icon: Shield,
    title: "Protection & stockage",
    description:
      "Sleeves, toploaders, boîtes de rangement... Tout pour protéger votre collection et vos cartes précieuses.",
  },
  {
    icon: Sparkles,
    title: "Cartes à l'unité",
    description:
      "Notre vitrine Pokémon TCG propose des cartes à l'unité : rares, ultra-rares, alt art et cartes gradées.",
  },
  {
    icon: CalendarCheck,
    title: "Événements & tournois",
    description:
      "Tournois Pokémon, soirées manga, dédicaces... Participez à la vie de la communauté dijonnaise.",
  },
];

export function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, i) => (
        <AnimatedCard key={service.title} index={i}>
          <service.icon size={28} className="text-accent mb-3" />
          <h3 className="font-bold mb-2">{service.title}</h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {service.description}
          </p>
        </AnimatedCard>
      ))}
    </div>
  );
}
