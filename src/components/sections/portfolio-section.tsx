import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import ProjectPanel from "@/components/portfolio/project-panel";
import { findImage } from "@/lib/project-image";
import { projects } from "@/lib/projects";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="section-padding">
      <div className="container-max px-6">
        <ScrollReveal>
          <span className="bracket-label">PORTFOLIO</span>
          <h2 className="display-heading mt-4 text-3xl text-foreground sm:text-4xl lg:text-5xl">
            Our approach to <span className="gradient-text">technology</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Real projects. Real outcomes. Every product is live and deployed.
          </p>
        </ScrollReveal>

        {/* Stacked cards on small screens; hover/focus accordion on desktop. */}
        <ScrollReveal className="mt-12">
          <div className="group/row flex flex-col gap-4 lg:h-[32rem] lg:flex-row lg:gap-3">
            {projects.map((project, i) => (
              <ProjectPanel key={project.title} project={project} image={findImage(project.title)} first={i === 0} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="mt-10 text-center">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:text-accent"
          >
            View all case studies
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
