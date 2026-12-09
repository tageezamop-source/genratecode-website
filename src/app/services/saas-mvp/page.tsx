import BuildPhases from "@/components/services/build-phases";
import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/json-ld";

const title = "SaaS MVP Development";
const description =
  "From validated idea to working product in 4–8 weeks. Investor-ready MVPs with authentication, payments, and core features built in.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/saas-mvp" },
};

export default function SaaSMVPPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: title, path: "/services/saas-mvp" },
        ]}
      />
      <ServiceJsonLd name={title} description={description} path="/services/saas-mvp" />
      <PageHero
        badge="SaaS MVP Development"
        title="From validated idea to working"
        highlight="product"
        subtitle={description}
      />

      <BuildPhases />

      <CTABanner
        title="Have an Idea Worth"
        highlight="Building?"
        subtitle="Tell us about your concept. We'll scope it into a fixed-price MVP roadmap."
      />
    </>
  );
}
