import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import ContactSection from "@/components/sections/contact-section";
import { BreadcrumbJsonLd } from "@/components/json-ld";

const title = "Contact Us";
const description =
  "Free 30-minute strategy call. Fixed-price quotes. We reply within 24 hours. Let's talk about what you're trying to build or automate.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <PageHero
        badge="Contact"
        title="Tell us what you want to"
        highlight="build"
        subtitle={description}
        ctaText="Go to the form"
        ctaLink="#contact-form"
      />
      <div id="contact-form" className="scroll-mt-16">
        <ContactSection />
      </div>
    </>
  );
}
