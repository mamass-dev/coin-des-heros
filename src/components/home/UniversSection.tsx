"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import Link from "next/link";
import { BookOpen, Zap, Layers, Palette, Package, Crown } from "lucide-react";

const univers = [
  {
    icon: BookOpen,
    title: "Manga & Anime",
    description: "Shonen, Seinen, Shojo, Josei... Toutes les séries cultes et les dernières sorties japonaises.",
    gradient: "from-red-500/20 to-orange-500/20",
    borderColor: "hover:border-red-500/50",
  },
  {
    icon: Zap,
    title: "Comics Américains",
    description: "Marvel, DC, Image Comics, Dark Horse. Super-héros et graphic novels d'exception.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    borderColor: "hover:border-blue-500/50",
  },
  {
    icon: Layers,
    title: "Pokémon TCG",
    description: "Boosters, displays, decks, cartes rares et accessoires. Tournois réguliers en boutique.",
    gradient: "from-yellow-500/20 to-amber-500/20",
    borderColor: "hover:border-yellow-500/50",
  },
  {
    icon: Palette,
    title: "BD Franco-Belge",
    description: "Les classiques et les pépites contemporaines de la bande dessinée européenne.",
    gradient: "from-green-500/20 to-emerald-500/20",
    borderColor: "hover:border-green-500/50",
  },
  {
    icon: Package,
    title: "Figurines & Goodies",
    description: "Statues, figurines, posters, vêtements et accessoires pour fans exigeants.",
    gradient: "from-purple-500/20 to-pink-500/20",
    borderColor: "hover:border-purple-500/50",
  },
  {
    icon: Crown,
    title: "Éditions Collector",
    description: "Coffrets, éditions limitées, artbooks et imports exclusifs pour collectionneurs.",
    gradient: "from-amber-500/20 to-yellow-500/20",
    borderColor: "hover:border-amber-500/50",
  },
];

export function UniversSection() {
  return (
    <section className="py-20 md:py-28 section-gradient">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Nos Univers"
          subtitle="Six univers passionnants à explorer dans notre boutique dijonnaise."
          accent="yellow"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {univers.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href="/passionnes" className="block group">
                <div
                  className={`relative overflow-hidden rounded-2xl border border-border ${item.borderColor} transition-all duration-300 p-8 h-full`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <div className="relative z-10">
                    <item.icon
                      size={40}
                      className="mb-4 text-text-secondary group-hover:text-text transition-colors"
                    />
                    <h3 className="text-xl font-bold mb-2 group-hover:text-text transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
