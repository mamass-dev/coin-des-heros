"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { Calendar, Mail, Trophy, Mic, BookOpen, Gamepad2 } from "lucide-react";

const events = [
  {
    icon: Trophy,
    title: "Tournoi Pokémon TCG",
    description: "Chaque samedi à 14h. Tous niveaux bienvenus. Lots exclusifs à gagner !",
    frequency: "Hebdomadaire",
  },
  {
    icon: Mic,
    title: "Soirées Dédicace",
    description: "Rencontrez les auteurs et artistes manga/comics dans notre espace dédié.",
    frequency: "Mensuel",
  },
  {
    icon: BookOpen,
    title: "Club de Lecture Manga",
    description: "Échangez vos coups de cœur et découvrez de nouvelles séries entre passionnés.",
    frequency: "Bi-mensuel",
  },
  {
    icon: Gamepad2,
    title: "Soirées Gaming",
    description: "Jeux de société, JDR et sessions gaming dans une ambiance conviviale.",
    frequency: "Mensuel",
  },
];

export function CommunitySection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Rejoignez la communauté"
          subtitle="Événements réguliers, tournois et rencontres entre passionnés à Dijon."
        />

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {events.map((event, i) => (
            <AnimatedCard key={event.title} index={i} className="flex gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <event.icon size={24} className="text-accent" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold">{event.title}</h3>
                  <span className="text-xs px-2 py-0.5 bg-yellow/10 text-yellow rounded-full">
                    {event.frequency}
                  </span>
                </div>
                <p className="text-text-secondary text-sm">{event.description}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-surface border border-border rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto"
        >
          <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <Mail size={28} className="text-accent" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Newsletter des Héros</h3>
          <p className="text-text-secondary mb-6">
            Recevez les dernières sorties, événements et offres exclusives directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
            <button className="px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-all duration-300 glow-red-hover whitespace-nowrap cursor-pointer">
              <Calendar size={16} className="inline mr-2" />
              S&apos;inscrire
            </button>
          </div>
          <p className="text-xs text-text-secondary mt-3">
            Pas de spam, promis. Désinscription en un clic.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
