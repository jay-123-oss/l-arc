import { AnnouncementBar } from "@/components/sections/announcement-bar";
import { Header } from "@/components/navigation/header";
import Footer from "@/components/layout/footer";
import { PromoHero } from "@/components/sections/promo-hero";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { Benefits } from "@/components/sections/benefits";
import { PlatformIntro } from "@/components/sections/platform-intro";
import { LearningCategories } from "@/components/sections/learning-categories";
import { FeaturedServices } from "@/components/sections/featured-services";
import { HowItWorks } from "@/components/sections/how-it-works";
import { AppPreview } from "@/components/sections/app-preview";
import { Events } from "@/components/sections/events";
import { Resources } from "@/components/sections/resources";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <PromoHero />
        <Hero />
        <Stats />
        <Testimonials />
        <Benefits />
        <PlatformIntro />
        <LearningCategories />
        <FeaturedServices />
        <HowItWorks />
        <AppPreview />
        <Events />
        <Resources />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
