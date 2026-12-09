import ScrollReveal from "@/components/scroll-reveal";
import Marquee from "@/components/marquee";
import StatCard from "@/components/stat-card";

const stats = [
  { value: 20, suffix: "+", label: "Projects delivered across 3 countries" },
  { value: 50, suffix: "+", label: "Senior designers and software engineers" },
  { value: 70, suffix: "%", label: "Faster MVP launches vs industry average" },
];

export default function StatsSection() {
  return (
    <>
      <Marquee
        items={["Bringing strategy, design, and engineering together to build software that lasts."]}
      />
      <section className="section-padding bg-surface">
        <div className="container-max px-6">
          <ScrollReveal>
            <span className="bracket-label">NUMBERS THAT MATTER</span>
          </ScrollReveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {stats.map((stat, idx) => (
              <ScrollReveal key={stat.label} delay={idx * 0.12}>
                <StatCard value={stat.value} suffix={stat.suffix} label={stat.label} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
