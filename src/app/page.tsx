import type { Metadata } from "next";
import HeroSection from "@/components/sections/hero-section";
import Marquee from "@/components/marquee";
import ServicesSection from "@/components/sections/services-section";
import TechStackSection from "@/components/sections/tech-stack-section";
import PortfolioSection from "@/components/sections/portfolio-section";
import StatsSection from "@/components/sections/stats-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import FAQSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} — AI-Powered Software Development Partner`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <Marquee
        items={[
          "GENRATE CODE",
          "YOUR AI-POWERED PARTNER",
          "FROM IDEAS TO PRODUCTS TO SCALE",
          "INTELLIGENT PRODUCTS PEOPLE LOVE",
        ]}
      />
      <ServicesSection />
      <Marquee items={["MODERN", "RELIABLE", "SCALABLE", "PROVEN", "PRODUCTION-READY"]} reverse />
      <TechStackSection />
      <PortfolioSection />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
