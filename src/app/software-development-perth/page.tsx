import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd, FAQJsonLd, ServiceJsonLd } from "@/components/json-ld";
import { blogPosts } from "@/lib/blog-posts";

const title = "Software Development Company Serving Perth";
const description =
  "Custom software, AI automation and MVPs for businesses across Greater Perth. Fixed-price quotes, 4 to 8 week MVPs and replies within 24 hours.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/software-development-perth" },
};

const services = [
  {
    title: "MVPs and SaaS products",
    text: "Take an idea from scoping to a working product your first customers can use, in 4 to 8 weeks.",
  },
  {
    title: "AI agents and automation",
    text: "Replace repetitive admin, data entry and reporting with AI that runs around the clock.",
  },
  {
    title: "AI receptionist",
    text: "Answer calls and enquiries, book appointments and qualify leads outside office hours.",
  },
  {
    title: "Internal tools and dashboards",
    text: "Replace spreadsheets and manual reports with one live view of your operation.",
  },
  {
    title: "Custom software and apps",
    text: "Web and mobile software built around how your team actually works.",
  },
  {
    title: "API integrations",
    text: "Connect the systems you already pay for so data moves without copy and paste.",
  },
];

const results = [
  {
    title: "AI workflow dashboard (logistics)",
    text: "Connected 4 departments and 40+ staff, saved 6 hours a week and compiles reports in under 3 minutes.",
  },
  {
    title: "B2B SaaS platform",
    text: "MVP shipped in 6 weeks with 12 active users at launch and no rewrite needed.",
  },
  {
    title: "Sendio (email marketing SaaS)",
    text: "Sending 10,000+ emails a month from day one.",
  },
];

const steps = [
  { title: "Free 30-minute call", text: "We learn what you need and whether we're the right fit." },
  { title: "Scoping session", text: "We agree the features, timeline and a fixed price in writing." },
  { title: "Design and build", text: "Weekly check-ins and a working build you can test as we go." },
  { title: "Launch", text: "We deploy, hand over the code and documentation, and train your team." },
  { title: "Support and growth", text: "An optional retainer for fixes, new features and scaling." },
];

const suburbs = [
  "Perth CBD",
  "West Perth",
  "East Perth",
  "Subiaco",
  "Osborne Park",
  "Malaga",
  "Joondalup",
  "Fremantle",
  "Cockburn",
  "Canning Vale",
  "Midland",
  "Armadale",
  "Rockingham",
];

const faqs = [
  {
    question: "Do you work with businesses in Perth?",
    answer:
      "Yes. We work with businesses across Greater Perth remotely, with video meetings scheduled in Perth business hours.",
  },
  {
    question: "How long does an MVP take?",
    answer: "Most MVPs take 4 to 8 weeks from the scoping session to launch.",
  },
  {
    question: "How much does custom software cost?",
    answer:
      "It depends on scope. You get a fixed price in writing after a free scoping session, so there are no surprise invoices.",
  },
  {
    question: "Do you build AI agents and automation?",
    answer:
      "Yes. We build AI agents, AI receptionists and workflow automation that connect to the tools you already use.",
  },
  {
    question: "Do you work with Perth startups as well as established businesses?",
    answer: "Yes. We build MVPs for founders, and internal tools and automation for established teams.",
  },
  {
    question: "How do we start?",
    answer: "Book a free 30-minute call, and we'll reply within 24 hours.",
  },
];

export default function SoftwareDevelopmentPerthPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: title, path: "/software-development-perth" },
        ]}
      />
      <ServiceJsonLd name={title} description={description} path="/software-development-perth" />
      <FAQJsonLd faqs={faqs} />

      <PageHero
        badge="Greater Perth"
        title="Custom software and AI development for"
        highlight="Perth businesses"
        subtitle="Genrate Code builds custom software, AI agents and SaaS products for businesses across Greater Perth, from the CBD and West Perth to Joondalup, Fremantle and Rockingham. We quote a fixed price after a free scoping call, ship most MVPs in 4 to 8 weeks, and reply to every enquiry within 24 hours."
        ctaText="Book a free call"
      />

      <section className="md:px-6 lg:px-20">
        <div className="container-max px-6 py-16 lg:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            What we build for Perth businesses
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-bold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface md:px-6 lg:px-20">
        <div className="container-max grid gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Built for how Greater Perth businesses work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Greater Perth companies in resources, construction, health, logistics and professional services often run
              on a mix of field teams, spreadsheets and off-the-shelf tools that don&apos;t talk to each other. That is
              where custom software and AI automation pay back fastest: fewer manual hours, faster reporting and fewer
              errors.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Areas we serve across Greater Perth
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We work with businesses throughout Greater Perth. Meetings run by video call in Perth business hours.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {suburbs.map((suburb) => (
                <li key={suburb} className="rounded-full border border-border px-3 py-1 text-sm text-foreground">
                  {suburb}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="md:px-6 lg:px-20">
        <div className="container-max px-6 py-16 lg:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">Results from recent projects</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {results.map((result) => (
              <div key={result.title} className="rounded-2xl border border-border p-6">
                <h3 className="font-display text-lg font-bold text-foreground">{result.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{result.text}</p>
              </div>
            ))}
          </div>
          <Link href="/case-studies" className="mt-8 inline-block text-sm font-semibold text-accent hover:underline">
            See all case studies
          </Link>
        </div>
      </section>

      <section className="bg-surface md:px-6 lg:px-20">
        <div className="container-max px-6 py-16 lg:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">How we work</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-mono text-sm text-accent">0{index + 1}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="md:px-6 lg:px-20">
        <div className="container-max px-6 py-16 lg:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">Frequently asked questions</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-display text-lg font-bold text-foreground">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 font-display text-2xl font-bold tracking-tight text-foreground">Guides for Perth businesses</h2>
          <ul className="mt-6 space-y-3">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="text-base font-semibold text-accent hover:underline">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        title="Book your free"
        highlight="strategy call"
        subtitle="Tell us what you want to build. We reply within 24 hours with next steps and a fixed-price quote."
        buttonText="Book a free call"
      />
    </>
  );
}
