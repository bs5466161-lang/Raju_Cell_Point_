import { PageTransition } from "../components/animations/MotionPrimitives";
import { HaloArchHero } from "../components/ui/halo-arch-hero";
import { HeroSection } from "../components/home/HeroSection";
import { TrendingSection } from "../components/home/TrendingSection";
import { CategoryShowcase } from "../components/home/CategoryShowcase";
import { FeaturedProductsSection, NewArrivalsSection } from "../components/home/FeaturedAndNewSections";
import { CategoryPromotions } from "../components/home/CategoryPromotions";
import { WhyChooseSection, ReviewsSection } from "../components/home/WhyChooseAndReviews";
import { ShopAndProprietorSection } from "../components/home/ShopAndProprietorSection";

export function Home() {
  return (
    <PageTransition>
      <HaloArchHero />
      <HeroSection />
      <TrendingSection />
      <CategoryShowcase />
      <FeaturedProductsSection />
      <NewArrivalsSection />
      <CategoryPromotions />
      <WhyChooseSection />
      <ReviewsSection />
      <ShopAndProprietorSection />
    </PageTransition>
  );
}
