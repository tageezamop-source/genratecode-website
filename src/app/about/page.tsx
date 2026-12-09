import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { AboutPageJsonLd, BreadcrumbJsonLd } from "@/components/json-ld";
import CompanyFacts from "@/components/about/company-facts";
import WhatWeDo from "@/components/about/what-we-do";
import HowWeWork from "@/components/about/how-we-work";
import TeamSection from "@/components/about/team-section";
import EngagementModels from "@/components/about/engagement-models";
import AboutFaq from "@/components/about/about-faq";

const title = "About Genrate Code | AI-Powered Software Development, Torrance CA";
const description =
  "Genrate Code is an AI-powered custom software company in Torrance, California. We build MVPs, AI automation and internal tools for founders and growing businesses, on fixed prices and timelines.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", title, description, url: "/about", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description },
};

export default function AboutPage() {
  return (
    <>
      <AboutPageJsonLd name={title} description={description} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <PageHero
        badge="About Us"
        title="We build software that"
        highlight="works"
        subtitle="Genrate Code is a custom software and AI automation company. We work with startups and growing businesses that need software built correctly the first time."
      />
      <CompanyFacts />
      <WhatWeDo />
      <HowWeWork />
      <TeamSection />
      <EngagementModels />
      <AboutFaq />
      <CTABanner
        title="Let's Talk About Your"
        highlight="Project"
        subtitle="Tell us what you are trying to build or automate. We'll come back within 24 hours with an honest assessment."
      />
    </>
  );
}
