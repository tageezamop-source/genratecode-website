import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./scroll-reveal";

export default function CTABanner({
  title = "Let's",
  highlight = "work",
  subtitle = "Ready to build something great? Tell us about your project.",
  buttonText = "Start a Project",
  buttonLink = "/contact",
}: {
  title?: string;
  highlight?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
}) {
  return (
    <section className="bg-accent text-accent-foreground md:px-6 lg:px-20">
      <ScrollReveal className="container-max flex flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between lg:py-16">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {title} {highlight}
          </h2>
          <p className="mt-3 max-w-xl text-sm opacity-80">{subtitle}</p>
        </div>
        <Link
          href={buttonLink}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-cta px-8 py-3.5 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90 md:self-auto"
        >
          {buttonText}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
