import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { faqItems } from "@/data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildMetadata();

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(faqItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <ReviewsSection />
        <AboutSection />
        <FaqSection />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
