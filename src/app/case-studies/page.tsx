import { caseStudies } from "@/lib/case-studies";
import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import CaseStudyCard from "@/components/sections/case-study-card";
import { BreadcrumbJsonLd } from "@/components/json-ld";

const title = "Case Studies";
const description =
  "Real projects, real outcomes. See how Genrate Code has helped startups and businesses ship MVPs, automate workflows, and scale software.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }]} />
      <PageHero
        badge="Portfolio"
        title="Our approach to"
        highlight="technology"
        subtitle="Real projects, real outcomes. See how we've helped businesses achieve measurable growth through AI and custom software."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-4xl space-y-6 px-6">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.title} study={cs} />
          ))}
        </div>
      </section>

      <CTABanner title="Want Results Like" highlight="These" subtitle="Tell us what you are trying to build or automate." />
    </>
  );
}
