import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import ServiceExplorer from "@/components/services/service-explorer";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-primary text-primary-foreground">
      <div className="container-max px-6">
        <ScrollReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="bracket-label text-sky-300!">MAIN SERVICES</span>
            <h2 className="display-heading mt-4 text-3xl text-white! sm:text-4xl lg:text-5xl">What we can build for you</h2>
          </div>
          <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-sky-300">
            View all services
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="mt-12">
          <ServiceExplorer />
        </ScrollReveal>
      </div>
    </section>
  );
}
