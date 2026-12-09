import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import { serviceLinks } from "@/lib/site-config";

// Internal links with descriptive anchor text help crawlers (and AI tools)
// connect this page to the service pages it talks about.
export default function WhatWeDo() {
  const services = serviceLinks.filter((s) => s.href !== "/services");

  return (
    <section className="section-padding bg-surface" aria-labelledby="what-we-do-heading">
      <div className="container-max px-6">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            WHAT WE DO
          </span>
          <h2 id="what-we-do-heading" className="display-heading mt-4 max-w-2xl text-3xl text-foreground sm:text-4xl">
            Three things we do <span className="gradient-text">really well</span>
          </h2>
        </ScrollReveal>

        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {services.map((s, i) => (
            <li key={s.href}>
              <ScrollReveal delay={i * 0.08} className="h-full">
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-[20px] border border-border bg-background p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_30px_60px_-40px_rgba(3,105,161,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8"
                >
                  <span className="font-mono text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-foreground">{s.label}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Learn more
                    <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
