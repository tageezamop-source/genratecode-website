import { CheckCircle2 } from "lucide-react";

const outcomes = [
  "30–50% reduction in manual operational hours within 60 days",
  "Custom AI agents trained on your exact business processes",
  "Full documentation and handover — no vendor lock-in",
];

export default function OutcomeList() {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-max px-6">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">What you get</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {outcomes.map((o) => (
            <li key={o} className="rounded-3xl border border-white/10 bg-white/5 p-7 text-sm leading-relaxed">
              <CheckCircle2 size={26} className="mb-5 text-sky-300" />
              {o}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
