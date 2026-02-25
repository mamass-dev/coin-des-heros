import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const footerLinks = {
  navigation: [
    { href: "/", label: "Accueil" },
    { href: "/passionnes", label: "Passionnés" },
    { href: "/professionnels", label: "Professionnels" },
    { href: "/import-export", label: "Import/Export" },
    { href: "/a-propos", label: "À Propos" },
    { href: "/blog", label: "Blog" },
  ],
  univers: [
    { href: "/passionnes", label: "Manga & Anime" },
    { href: "/passionnes", label: "Comics Américains" },
    { href: "/passionnes", label: "Pokémon TCG" },
    { href: "/passionnes", label: "BD Franco-Belge" },
    { href: "/passionnes", label: "Figurines & Goodies" },
    { href: "/passionnes", label: "Éditions Collector" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand + NAP */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center font-bold text-white text-lg">
                CH
              </div>
              <div>
                <span className="font-bold text-lg text-text block leading-tight">
                  Le Coin des Héros
                </span>
                <span className="text-xs text-text-secondary">
                  Manga • Comics • Pokémon
                </span>
              </div>
            </div>
            <p className="text-text-secondary text-sm mb-6 leading-relaxed">
              Votre librairie indépendante spécialisée manga, comics et Pokémon
              au cœur de Dijon. Conseils passionnés depuis 2024.
            </p>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                <address className="not-italic">
                  12 Rue de la Liberté<br />21000 Dijon, France
                </address>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-accent shrink-0" />
                <a href="tel:+33380000000" className="hover:text-text transition-colors">
                  03 80 00 00 00
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-accent shrink-0" />
                <a href="mailto:contact@coin-des-heros.fr" className="hover:text-text transition-colors">
                  contact@coin-des-heros.fr
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={16} className="text-accent mt-0.5 shrink-0" />
                <div>
                  <p>Mar - Sam : 10h - 19h</p>
                  <p>Dimanche : 14h - 18h</p>
                  <p>Lundi : Fermé</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-text mb-4">Navigation</h3>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Univers */}
          <div>
            <h3 className="font-semibold text-text mb-4">Nos Univers</h3>
            <ul className="space-y-2">
              {footerLinks.univers.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Réseaux + Map */}
          <div>
            <h3 className="font-semibold text-text mb-4">Suivez-nous</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="https://instagram.com/lecoindesheros"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-all"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/lecoindesheros"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-all"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
            <div className="rounded-xl overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2710.5!2d5.0415!3d47.3220!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDE5JzE5LjIiTiA1wrAwMic0OS40IkU!5e0!3m2!1sfr!2sfr!4v1700000000000"
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Le Coin des Héros - Dijon"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} Le Coin des Héros. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-text transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="hover:text-text transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
