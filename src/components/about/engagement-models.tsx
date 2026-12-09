import { Check } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

const models = [
  {
    name: "Project-based",
    summary: "Fixed scope, fixed price, fixed delivery date.",
    bestFor: "MVPs, internal tools and defined automation projects",
    points: ["Scoping session before any quote", "Fixed-price quote within 24 hours", "Weekly working demos", "Support period after launch"],
    featured: false,
  },
  {
    name: "Retainer",
    summary: "Monthly development capacity for ongoing work.",
    bestFor: "Growing products that need steady feature work and maintenance",
    points: ["Ongoing builds and feature additions", "Continuous improvement", "Team augmentation", "Direct line to the engineers"],
    featured: true,
  },
];

export default function EngagementModels() {
  return (
    <section className="section-padding bg-surface" aria-labelledby="engagement-heading">
      <div className="container-max px-6">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            ENGAGEMENT MODELS
          </span>
          <h2 id="engagement-heading" className="display-heading mt-4 text-3xl text-foreground sm:text-4xl">
            How we <span className="gradient-text">work with you</span>
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
          {models.map((m, i) => (
            <ScrollReveal key={m.name} delay={i * 0.1} className="h-full">
              <article
                className={`h-full rounded-3xl border p-8 lg:p-10 ${
                  m.featured ? "border-transparent bg-accent text-accent-foreground" : "border-border bg-background"
                }`}
              >
                <h3 className={`font-display text-2xl font-bold ${m.featured ? "" : "text-foreground"}`}>{m.name}</h3>
                <p className={`mt-2 text-base ${m.featured ? "opacity-90" : "text-foreground"}`}>{m.summary}</p>
                <p className={`mt-2 text-sm ${m.featured ? "opacity-80" : "text-muted-foreground"}`}>
                  Best for: {m.bestFor}.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <Check size={16} aria-hidden="true" className={`mt-0.5 shrink-0 ${m.featured ? "" : "text-accent"}`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
