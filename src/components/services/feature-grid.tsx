import type { LucideIcon } from "lucide-react";

type Feature = { icon: LucideIcon; title: string; description: string };

export default function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <section className="section-padding bg-surface">
      <div className="container-max divide-y divide-border border-y border-border px-6">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="grid items-center gap-4 py-8 md:grid-cols-[6rem_1fr_1.4fr_auto] md:gap-8">
              <span className="font-display text-4xl font-bold text-accent/30">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-xl font-bold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              <Icon size={28} className="hidden text-accent md:block" aria-hidden />
            </div>
          );
        })}
      </div>
    </section>
  );
}
