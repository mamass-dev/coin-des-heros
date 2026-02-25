export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Store", "BookStore"],
    name: "Le Coin des Héros",
    alternateName: "Le Coin des Héros Dijon",
    description:
      "Librairie indépendante spécialisée manga, comics américains et Pokémon à Dijon. Conseils d'experts, événements communautaires, éditions rares et import japonais.",
    url: "https://coin-des-heros.fr",
    telephone: "+33380000000",
    email: "contact@coin-des-heros.fr",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Rue de la Liberté",
      addressLocality: "Dijon",
      addressRegion: "Bourgogne-Franche-Comté",
      postalCode: "21000",
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.322,
      longitude: 5.0415,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "14:00",
        closes: "18:00",
      },
    ],
    priceRange: "€€",
    image: "https://coin-des-heros.fr/images/og-image.jpg",
    sameAs: [
      "https://instagram.com/lecoindesheros",
      "https://facebook.com/lecoindesheros",
    ],
    areaServed: {
      "@type": "City",
      name: "Dijon",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nos Produits",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Product", name: "Manga" } },
        { "@type": "Offer", itemOffered: { "@type": "Product", name: "Comics Américains" } },
        { "@type": "Offer", itemOffered: { "@type": "Product", name: "Cartes Pokémon" } },
        { "@type": "Offer", itemOffered: { "@type": "Product", name: "BD Franco-Belge" } },
        { "@type": "Offer", itemOffered: { "@type": "Product", name: "Figurines" } },
      ],
    },
  };
}

export function getReviewSchema(reviews: { author: string; rating: number; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Le Coin des Héros",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: reviews.length.toString(),
      bestRating: "5",
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating.toString(),
        bestRating: "5",
      },
      reviewBody: r.text,
    })),
  };
}

export function getBlogPostSchema({
  title,
  description,
  slug,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: `https://coin-des-heros.fr/blog/${slug}`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Organization",
      name: "Le Coin des Héros",
    },
    publisher: {
      "@type": "Organization",
      name: "Le Coin des Héros",
      logo: {
        "@type": "ImageObject",
        url: "https://coin-des-heros.fr/images/og-image.jpg",
      },
    },
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
