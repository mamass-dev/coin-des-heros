import { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { CTAButton } from "@/components/shared/CTAButton";
import {
  Globe,
  Plane,
  Package,
  ShieldCheck,
  Sparkles,
  Clock,
} from "lucide-react";

export const metadata: Metadata = createMetadata({
  title: "Import/Export | Éditions Japonaises & Américaines",
  description:
    "Service d'import direct du Japon et des USA. Éditions originales, collector et introuvables. Le Coin des Héros, votre passerelle vers le monde du manga et des comics à Dijon.",
  path: "/import-export",
});

const features = [
  {
    icon: Globe,
    title: "Réseau international",
    description:
      "Partenaires directs au Japon (Tokyo, Osaka) et aux États-Unis (New York, Los Angeles). Accès aux catalogues des plus grands distributeurs.",
  },
  {
    icon: Plane,
    title: "Import direct Japon",
    description:
      "Manga en version originale, artbooks japonais, éditions limitées Shueisha/Kodansha, goodies exclusifs et figurines Japan-only.",
  },
  {
    icon: Package,
    title: "Import USA",
    description:
      "Comics en VO, variant covers, éditions spéciales Marvel/DC/Image, TPB et omnibus non traduits en français.",
  },
  {
    icon: ShieldCheck,
    title: "Qualité garantie",
    description:
      "Chaque article importé est vérifié, protégé et stocké dans des conditions optimales. Emballage soigné pour un état mint garanti.",
  },
  {
    icon: Sparkles,
    title: "Éditions introuvables",
    description:
      "Pièces collector épuisées, premiers tirages, éditions numérotées... Notre réseau nous permet de dénicher les trésors les plus rares.",
  },
  {
    icon: Clock,
    title: "Délais maîtrisés",
    description:
      "Import Japon : 2-3 semaines. Import USA : 1-2 semaines. Suivi de commande et notification à réception.",
  },
];

export default function ImportExportPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 hero-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="gradient-text">Import</span> / Export
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            Votre passerelle vers les éditions japonaises et américaines.
            Accédez aux trésors introuvables en France, directement depuis Dijon.
          </p>
          <CTAButton href="/passionnes#contact" variant="primary" size="lg">
            Commander un import
          </CTAButton>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Notre service d'import"
            subtitle="Un pont direct entre vous et les plus grandes maisons d'édition du monde."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-surface border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors"
              >
                <feature.icon size={28} className="text-accent mb-3" />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Comment ça marche ?"
            subtitle="Un processus simple en 4 étapes."
            accent="yellow"
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Demande",
                desc: "Vous nous décrivez l'article recherché (titre, édition, condition souhaitée).",
              },
              {
                step: "02",
                title: "Recherche",
                desc: "On contacte notre réseau et vous envoyons un devis sous 48h.",
              },
              {
                step: "03",
                title: "Commande",
                desc: "Validation et paiement. L'article est commandé et expédié vers Dijon.",
              },
              {
                step: "04",
                title: "Réception",
                desc: "Notification dès réception. Retrait en boutique ou envoi possible.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent font-black text-lg">{item.step}</span>
                </div>
                <h3 className="font-bold mb-1">{item.title}</h3>
                <p className="text-text-secondary text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <SectionTitle
            title="Notre vision"
            subtitle="Rendre accessible l'inaccessible."
          />
          <p className="text-text-secondary leading-relaxed mb-6">
            Trop de fans français passent à côté d&apos;éditions incroyables simplement parce qu&apos;elles ne sont pas
            distribuées en France. Notre mission est de briser ces frontières. Que ce soit un artbook Shueisha
            vendu uniquement à la Jump Festa, un variant cover exclusif de la San Diego Comic-Con, ou
            une figurine Bandai réservée au marché japonais : on le trouve, on le ramène, on vous le livre.
          </p>
          <p className="text-text-secondary leading-relaxed mb-8">
            À terme, nous développons aussi un réseau d&apos;export pour faire rayonner les talents
            français (BD, mangakas français, artistes indé) à l&apos;international. Le Coin des Héros,
            c&apos;est un pont dans les deux sens.
          </p>
          <CTAButton href="/passionnes#contact" variant="primary" size="lg">
            Discuter de votre projet d&apos;import
          </CTAButton>
        </div>
      </section>
    </>
  );
}
