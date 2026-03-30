/*
 * Home Page — Vital Ring Landing Page
 * Diseño: Obsidian Luxe — Minimalismo industrial premium
 * Paleta: Negro mate (#0A0A0A), Plata (#C0C0C0), Oro (#C9A96E), Blanco (#FFFFFF)
 * Tipografía: Space Grotesk (display) + DM Sans (body)
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SocialProof from "@/components/SocialProof";
import FeaturesSection from "@/components/FeaturesSection";
import ColorsSection from "@/components/ColorsSection";
import AppSection from "@/components/AppSection";
import SpecsSection from "@/components/SpecsSection";
import PricingSection from "@/components/PricingSection";
import LifestyleSection from "@/components/LifestyleSection";
import ReviewsSection from "@/components/ReviewsSection";
import SizingSection from "@/components/SizingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SocialProof />
      <FeaturesSection />
      <ColorsSection />
      <AppSection />
      <SpecsSection />
      <PricingSection />
      <LifestyleSection />
      <ReviewsSection />
      <SizingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
