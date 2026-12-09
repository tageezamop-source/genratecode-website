import FeatureGrid from "@/components/services/feature-grid";
import OutcomeList from "@/components/services/outcome-list";
import type { Metadata } from "next";
import { Bot, BrainCircuit, TrendingUp, Workflow } from "lucide-react";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/json-ld";

const title = "AI Automation & Workflow Optimization";
const description =
  "We replace manual, repetitive business processes with AI-driven systems that run 24/7. Clients typically reduce manual operational hours by 30–50% within the first 60 days.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/ai-automation" },
};

const features = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Map, optimize, and automate your most time-consuming business processes with AI-powered pipelines.",
  },
  {
    icon: BrainCircuit,
    title: "Intelligent Data Processing",
    description: "Extract, transform, and analyze data automatically — from invoices to customer feedback.",
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description: "Deploy task-specific AI agents that handle customer support, lead qualification, and more.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Leverage machine learning to forecast demand, detect anomalies, and optimize resources.",
  },
];

export default function AIAutomationPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: title, path: "/services/ai-automation" },
        ]}
      />
      <ServiceJsonLd name={title} description={description} path="/services/ai-automation" />
      <PageHero badge="AI Automation" title="AI automation & workflow" highlight="optimization" subtitle={description} />

      <FeatureGrid features={features} />

      <OutcomeList />

      <CTABanner
        title="Ready to Automate Your"
        highlight="Operations"
        subtitle="Tell us what you're spending too much time on. We'll show you what can be automated."
      />
    </>
  );
}
