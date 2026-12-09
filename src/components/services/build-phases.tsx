const phases = [
  { num: "01", title: "Discovery & Scoping", desc: "Map the problem, define technical scope, provide a fixed-price proposal." },
  { num: "02", title: "Architecture & Design", desc: "System architecture and UI designed before writing product code. You approve the blueprint." },
  { num: "03", title: "Development & Integration", desc: "Iterative builds with weekly check-ins. Working features every week." },
  { num: "04", title: "Testing & Handover", desc: "Full testing under real data. Code, credentials, and walkthrough — no lock-in." },
];

export default function BuildPhases() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="display-heading text-center text-2xl sm:text-3xl">How we build</h2>
        <ol className="mt-12 border-l-2 border-accent/25">
          {phases.map((phase) => (
            <li key={phase.num} className="relative pb-10 pl-10 last:pb-0">
              <span className="absolute -left-[1.3rem] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-accent-foreground">
                {phase.num}
              </span>
              <h3 className="pt-2 font-display text-lg font-bold text-foreground">{phase.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{phase.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
