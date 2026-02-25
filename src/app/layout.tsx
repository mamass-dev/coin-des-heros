import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coin-des-heros.fr"),
  title: {
    default: "Le Coin des Héros | Librairie Manga, Comics & Pokémon à Dijon",
    template: "%s | Le Coin des Héros - Dijon",
  },
  description:
    "Le Coin des Héros, votre librairie indépendante spécialisée manga, comics et Pokémon à Dijon. Conseils d'experts, événements communautaires et éditions rares. Visitez-nous au cœur de Dijon !",
  keywords: [
    "librairie manga Dijon",
    "comics Dijon",
    "Pokémon Dijon",
    "boutique manga",
    "Le Coin des Héros",
    "librairie indépendante Dijon",
    "manga Bourgogne",
    "cartes Pokémon Dijon",
    "comics américains Dijon",
    "BD Dijon",
  ],
  authors: [{ name: "Le Coin des Héros" }],
  creator: "Le Coin des Héros",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://coin-des-heros.fr",
    siteName: "Le Coin des Héros",
    title: "Le Coin des Héros | Librairie Manga, Comics & Pokémon à Dijon",
    description:
      "Votre librairie indépendante spécialisée manga, comics et Pokémon au cœur de Dijon. Conseils passionnés, événements et éditions rares.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Le Coin des Héros - Librairie Manga Comics Pokémon Dijon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Coin des Héros | Manga, Comics & Pokémon à Dijon",
    description:
      "Librairie indépendante spécialisée manga, comics et Pokémon au cœur de Dijon.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://coin-des-heros.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${poppins.variable} ${inter.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
