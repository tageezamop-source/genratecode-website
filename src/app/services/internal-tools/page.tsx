import FeatureGrid from "@/components/services/feature-grid";
import type { Metadata } from "next";
import { Database, Gauge, LayoutDashboard, Lock } from "lucide-react";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/json-ld";

const title = "Internal Tools & Business Dashboards";
const description =
  "Custom dashboards, data management tools, and role-based access systems that replace 3–5 disconnected tools with one platform.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/internal-tools" },
};

const capabilities = [
  { icon: LayoutDashboard, title: "Custom Dashboards", description: "Real-time business intelligence dashboards that unify data from multiple sources." },
  { icon: Database, title: "Data Management Tools", description: "CRUD applications, admin panels, and data pipelines tailored to your workflow." },
  { icon: Lock, title: "Role-Based Access", description: "Granular permission systems ensuring the right people see the right data." },
  { icon: Gauge, title: "Performance Monitoring", description: "Track KPIs, monitor system health, and receive alerts before issues impact your business." },
];

export default function InternalToolsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: title, path: "/services/internal-tools" },
        ]}
      />
      <ServiceJsonLd name={title} description={description} path="/services/internal-tools" />
      <PageHero
        badge="Internal Tools"
        title="Internal tools & business"
        highlight="dashboards"
        subtitle="Spreadsheets break. Email chains lose information. We build internal tools that give your team one place to work, with real-time data."
      />

      <FeatureGrid features={capabilities} />

      <CTABanner
        title="Tired of Disconnected"
        highlight="Spreadsheets?"
        subtitle="Tell us what tools your team is duct-taping together. We'll design one system to replace them."
      />
    </>
  );
}
