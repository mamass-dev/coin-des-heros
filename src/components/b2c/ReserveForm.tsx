"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export function ReserveForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      id="contact"
      className="bg-surface border border-border rounded-2xl p-8 md:p-10 max-w-2xl mx-auto"
    >
      <h3 className="text-2xl font-bold mb-2 text-center">
        Réserver ou nous contacter
      </h3>
      <p className="text-text-secondary text-center mb-8">
        Envie de réserver un tome, poser une question ou demander un conseil ? Écrivez-nous !
      </p>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Nom
            </label>
            <input
              id="name"
              type="text"
              placeholder="Votre nom"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="votre@email.com"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-1">
            Sujet
          </label>
          <select
            id="subject"
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text focus:outline-none focus:border-accent transition-colors"
          >
            <option value="">Choisir un sujet</option>
            <option value="reservation">Réservation d&apos;un article</option>
            <option value="conseil">Demande de conseil</option>
            <option value="import">Import / Commande spéciale</option>
            <option value="evenement">Événements & Tournois</option>
            <option value="autre">Autre</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Décrivez votre demande..."
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-all duration-300 glow-red-hover flex items-center justify-center gap-2 cursor-pointer"
        >
          <Send size={18} />
          Envoyer
        </button>
      </form>
    </motion.div>
  );
}
