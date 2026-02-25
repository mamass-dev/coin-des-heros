"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { CTAButton } from "@/components/shared/CTAButton";
import { MapPin, Clock, Phone, Navigation, Car, Train } from "lucide-react";

const horaires = [
  { jour: "Lundi", heures: "Fermé", closed: true },
  { jour: "Mardi", heures: "10h - 19h", closed: false },
  { jour: "Mercredi", heures: "10h - 19h", closed: false },
  { jour: "Jeudi", heures: "10h - 19h", closed: false },
  { jour: "Vendredi", heures: "10h - 19h", closed: false },
  { jour: "Samedi", heures: "10h - 19h", closed: false },
  { jour: "Dimanche", heures: "14h - 18h", closed: false },
];

export function LocalSection() {
  return (
    <section className="py-20 md:py-28 section-gradient">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Nous trouver à Dijon"
          subtitle="Au cœur du centre-ville historique, à deux pas de la Place de la Libération."
          accent="yellow"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-border h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2710.5!2d5.0415!3d47.3220!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDE5JzE5LjIiTiA1wrAwMic0OS40IkU!5e0!3m2!1sfr!2sfr!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Le Coin des Héros - Localisation Dijon"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin size={24} className="text-accent" />
                <h3 className="text-lg font-bold">Adresse</h3>
              </div>
              <p className="text-text-secondary mb-4">
                12 Rue de la Liberté<br />
                21000 Dijon, France
              </p>
              <div className="flex flex-wrap gap-3">
                <CTAButton
                  href="https://maps.google.com/?q=Le+Coin+des+Heros+Dijon"
                  variant="primary"
                  size="sm"
                  external
                >
                  <Navigation size={16} className="mr-2" />
                  Itinéraire
                </CTAButton>
                <CTAButton href="tel:+33380000000" variant="outline" size="sm" external>
                  <Phone size={16} className="mr-2" />
                  Appeler
                </CTAButton>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={24} className="text-yellow" />
                <h3 className="text-lg font-bold">Horaires d&apos;ouverture</h3>
              </div>
              <div className="space-y-2">
                {horaires.map((h) => (
                  <div
                    key={h.jour}
                    className={`flex justify-between text-sm py-1 ${
                      h.closed ? "text-text-secondary" : "text-text"
                    }`}
                  >
                    <span>{h.jour}</span>
                    <span className={h.closed ? "text-accent" : "text-text-secondary"}>
                      {h.heures}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Access */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-3">Accès</h3>
              <div className="space-y-2 text-sm text-text-secondary">
                <p className="flex items-center gap-2">
                  <Train size={16} className="text-accent shrink-0" />
                  10 min à pied de la Gare de Dijon-Ville
                </p>
                <p className="flex items-center gap-2">
                  <Car size={16} className="text-accent shrink-0" />
                  Parking Darcy à 5 min
                </p>
                <p className="flex items-center gap-2">
                  <Navigation size={16} className="text-accent shrink-0" />
                  Tram T1 & T2 - Arrêt &quot;République&quot;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
