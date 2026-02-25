"use client";

import { motion } from "framer-motion";
import { CTAButton } from "@/components/shared/CTAButton";
import { Sparkles, BookOpen, Users } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center hero-gradient overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-accent/20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-full text-sm text-text-secondary mb-6"
          >
            <Sparkles size={14} className="text-yellow" />
            Librairie indépendante au cœur de Dijon
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6"
          >
            Votre univers{" "}
            <span className="gradient-text">Manga, Comics</span>
            {" "}& <span className="text-yellow">Pokémon</span> à Dijon
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-text-secondary mb-10 max-w-xl leading-relaxed"
          >
            Plus qu&apos;une librairie, un lieu de passion. Conseils d&apos;experts,
            éditions rares, événements communautaires et une sélection unique
            pour tous les fans de culture pop.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <CTAButton href="/passionnes" variant="primary" size="lg">
              <BookOpen size={20} className="mr-2" />
              Découvrir nos univers
            </CTAButton>
            <CTAButton href="/a-propos" variant="outline" size="lg">
              <Users size={20} className="mr-2" />
              Notre histoire
            </CTAButton>
            <CTAButton
              href="https://maps.google.com/?q=Le+Coin+des+Heros+Dijon"
              variant="secondary"
              size="lg"
              external
            >
              Venir en boutique
            </CTAButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 flex gap-8 md:gap-12"
          >
            {[
              { value: "5000+", label: "Références" },
              { value: "4.9/5", label: "Note Google" },
              { value: "500+", label: "Clients fidèles" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-bold text-accent">
                  {stat.value}
                </p>
                <p className="text-sm text-text-secondary">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
