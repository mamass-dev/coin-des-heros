import { HeroSection } from "@/components/home/HeroSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { UniversSection } from "@/components/home/UniversSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { reviews } from "@/lib/reviews-data";
import { LocalSection } from "@/components/home/LocalSection";
import { CommunitySection } from "@/components/home/CommunitySection";
import { getLocalBusinessSchema, getReviewSchema } from "@/lib/structured-data";

export default function HomePage() {
  const localBusinessSchema = getLocalBusinessSchema();
  const reviewSchema = getReviewSchema(
    reviews.map((r) => ({ author: r.author, rating: r.rating, text: r.text }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <HeroSection />
      <WhyUsSection />
      <UniversSection />
      <ReviewsSection />
      <LocalSection />
      <CommunitySection />
    </>
  );
}
