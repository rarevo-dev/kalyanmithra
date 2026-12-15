import { HeroSection } from "@/components/home/HeroSection";
import { ProfileCategories } from "@/components/home/ProfileCategories";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AssistantPromotion } from "@/components/home/AssistantPromotion";
import { SuccessStories } from "@/components/home/SuccessStories";
import { BlogSection } from "@/components/home/BlogSection";
import { LatestArticles } from "@/components/home/LatestArticles";
import { AppPromotion } from "@/components/home/AppPromotion";
import { FeaturedProfiles } from "@/components/home/FeaturedProfiles";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PromotionalBanner } from "@/components/home/PromotionalBanner";
import { SocialMedia } from "@/components/home/SocialMedia";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProfileCategories />
      <HowItWorks />
      <AssistantPromotion />
      <SuccessStories />
      <BlogSection />
      <LatestArticles />
      <AppPromotion />
      <FeaturedProfiles />
      <WhyChooseUs />
      <PromotionalBanner />
      <SocialMedia />
    </>
  );
}
