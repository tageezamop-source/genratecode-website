import ScrollReveal from "@/components/scroll-reveal";

const principles = [
  "We don't take projects where scope is unclear and budget is undefined",
  "We don't build generic websites. There are better tools for that",
  "We don't promise timelines we cannot keep",
  "We don't disappear after launch. All projects include a support period",
];

export default function HowWeWork() {
  return (
    <section className="section-padding" aria-labelledby="how-we-work-heading">
      <div className="container-max px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <ScrollReveal className="h-full">
            <div className="h-full rounded-3xl border border-border bg-surface p-8 lg:p-12">
              <span className="bracket-label">HOW WE WORK</span>
              <h2 id="how-we-work-heading" className="display-heading mt-4 text-2xl text-foreground sm:text-3xl">
                Built by builders
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  Every project starts with a scoping session where we map your actual workflow, not the ideal
                  version. We identify real inefficiencies, what can be automated, and what needs to be custom-built.
                </p>
                <p>
                  Then we build it in weekly sprints, test it under real conditions, and hand it over with
                  documentation. We do not use offshore teams to cut corners. Every line of code is written by the
                  team you speak to.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Panel stays navy in both themes (see --primary), so it uses explicit light text. */}
          <ScrollReveal delay={0.1} className="h-full">
            <div className="h-full rounded-3xl bg-primary p-8 text-primary-foreground lg:p-12">
              <span className="bracket-label text-sky-300!">HONEST BOUNDARIES</span>
              <h2 className="display-heading mt-4 text-2xl text-white! sm:text-3xl">What we don&apos;t do</h2>
              <ul className="mt-6 space-y-3 text-sm text-white/80 sm:text-base">
                {principles.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="font-mono font-bold text-sky-300">
                      —
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
