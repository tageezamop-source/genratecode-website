import { ArrowUpRight, Mail } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import { LinkedInIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";

// Answer-first intro + a plain fact sheet. Search engines and AI assistants
// quote short, self-contained statements like these, so they are real HTML text.
const facts: { term: string; detail: string }[] = [
  { term: "What we do", detail: "MVP development, AI automation, internal tools and custom software" },
  { term: "Address", detail: siteConfig.address.display },
  { term: "Serves", detail: "Clients worldwide, with remote delivery and weekly check-ins" },
  { term: "Team", detail: "50+ engineers and designers, all in-house" },
  { term: "Track record", detail: "20+ projects delivered across 3 countries" },
  { term: "Typical MVP timeline", detail: "4–8 weeks" },
  { term: "Pricing", detail: "Fixed-price quote after a scoping session" },
  { term: "Engagement models", detail: "Project-based or monthly retainer" },
  { term: "Response time", detail: "Within 24 hours" },
];

export default function CompanyFacts() {
  return (
    <section className="section-padding" aria-labelledby="who-heading">
      <div className="container-max grid gap-10 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            WHO WE ARE
          </span>
          <h2 id="who-heading" className="display-heading mt-4 text-3xl text-foreground sm:text-4xl">
            What is <span className="gradient-text">Genrate Code</span>?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-foreground sm:text-lg">
            {siteConfig.name} is an AI-powered software development company based in {siteConfig.address.short}. We help founders and growing businesses go from an idea to a working, scalable product: MVP
            development, AI automation, internal tools and custom software, delivered on fixed prices and fixed
            timelines.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            We don&apos;t build generic template websites. Every project starts with a scoping session, is built by the
            same team you speak to, and includes a support period after launch.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:text-accent"
            >
              <LinkedInIcon size={16} aria-hidden="true" />
              Follow on LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Mail size={16} aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <dl className="card-surface divide-y divide-border">
            {facts.map((f) => (
              <div key={f.term} className="grid gap-1 px-6 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{f.term}</dt>
                <dd className="text-sm text-foreground">
                  {f.term === "Address" ? (
                    <a
                      href={siteConfig.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                    >
                      {f.detail}
                    </a>
                  ) : (
                    f.detail
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </section>
  );
}
