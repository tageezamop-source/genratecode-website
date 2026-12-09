import ServiceList from "@/components/services/service-list";
import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd } from "@/components/json-ld";

const title = "Our Services";
const description =
  "Custom software development, AI automation, SaaS MVP builds, internal tools, and API integrations engineered to deliver measurable business outcomes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <PageHero
        badge="Our Services"
        title="Solutions that move the"
        highlight="needle"
        subtitle="Every project is engineered to deliver measurable business outcomes. We don't build features — we build results."
      />

      <ServiceList />

      <CTABanner />
    </>
  );
}
