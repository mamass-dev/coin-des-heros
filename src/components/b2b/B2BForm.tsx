"use client";

import { motion } from "framer-motion";
import { Send, Building2 } from "lucide-react";

export function B2BForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-surface border border-border rounded-2xl p-8 md:p-10 max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-center gap-3 mb-2">
        <Building2 size={28} className="text-accent" />
        <h3 className="text-2xl font-bold">Demande professionnelle</h3>
      </div>
      <p className="text-text-secondary text-center mb-8">
        Décrivez votre projet et nous vous recontactons sous 48h.
      </p>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="b2b-company" className="block text-sm font-medium mb-1">
              Entreprise / Structure
            </label>
            <input
              id="b2b-company"
              type="text"
              placeholder="Nom de votre structure"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="b2b-name" className="block text-sm font-medium mb-1">
              Nom & Prénom
            </label>
            <input
              id="b2b-name"
              type="text"
              placeholder="Votre nom"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="b2b-email" className="block text-sm font-medium mb-1">
              Email professionnel
            </label>
            <input
              id="b2b-email"
              type="email"
              placeholder="pro@entreprise.com"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="b2b-phone" className="block text-sm font-medium mb-1">
              Téléphone
            </label>
            <input
              id="b2b-phone"
              type="tel"
              placeholder="06 00 00 00 00"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="b2b-need" className="block text-sm font-medium mb-1">
            Type de besoin
          </label>
          <select
            id="b2b-need"
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text focus:outline-none focus:border-accent transition-colors"
          >
            <option value="">Sélectionnez votre besoin</option>
            <option value="partenariat">Partenariat commercial</option>
            <option value="gros">Vente en gros</option>
            <option value="evenement">Animation événementielle</option>
            <option value="merchandising">Merchandising personnalisé</option>
            <option value="ce">Comité d&apos;entreprise</option>
            <option value="conseil">Conseil & Expertise</option>
          </select>
        </div>

        <div>
          <label htmlFor="b2b-message" className="block text-sm font-medium mb-1">
            Décrivez votre projet
          </label>
          <textarea
            id="b2b-message"
            rows={5}
            placeholder="Budget estimé, volumes, délais, besoins spécifiques..."
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-text placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-all duration-300 glow-red-hover flex items-center justify-center gap-2 cursor-pointer"
        >
          <Send size={18} />
          Envoyer ma demande
        </button>
      </form>
    </motion.div>
  );
}
