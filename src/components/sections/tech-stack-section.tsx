import ScrollReveal from "@/components/scroll-reveal";
import { techGroups, type Tech } from "@/lib/tech-stack";

function TechChip({ tech }: { tech: Tech }) {
  return (
    <li className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground shadow-[0_8px_20px_-16px_rgba(15,23,42,0.35)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_14px_30px_-20px_rgba(3,105,161,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {"brand" in tech ? (
        <svg
          viewBox="0 0 24 24"
          width={17}
          height={17}
          fill="currentColor"
          aria-hidden="true"
          className="shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-accent"
        >
          <path d={tech.brand.path} />
        </svg>
      ) : (
        <tech.icon
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-accent"
        />
      )}
      {tech.name}
    </li>
  );
}

export default function TechStackSection() {
  return (
    <section id="tech" className="section-padding bg-surface" aria-labelledby="tech-heading">
      <div className="container-max px-6">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            TECH STACK
          </span>
          <h2 id="tech-heading" className="display-heading mt-4 max-w-2xl text-3xl text-foreground sm:text-4xl lg:text-5xl">
            Proven tools, <span className="gradient-text">built to scale</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            We choose technology based on what your product needs, not trends. Mainstream, well-supported tools that any
            good engineer can pick up, so you are never locked in to us.
          </p>
        </ScrollReveal>

        <div className="mt-12 border-t border-border">
          {techGroups.map((group, i) => (
            <ScrollReveal key={group.title} delay={i * 0.06}>
              <div className="grid gap-5 border-b border-border py-8 lg:grid-cols-[16rem_1fr] lg:gap-10">
                <div>
                  <p className="font-mono text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 id={`tech-group-${i}`} className="mt-1 font-display text-lg font-bold text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
                </div>
                <ul aria-labelledby={`tech-group-${i}`} className="flex flex-wrap content-start gap-3">
                  {group.items.map((tech) => (
                    <TechChip key={tech.name} tech={tech} />
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
