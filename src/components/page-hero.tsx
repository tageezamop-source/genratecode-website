import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  ctaText = "Let's Talk",
  ctaLink = "/contact",
}: {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary pt-32 pb-16 text-primary-foreground md:px-6 lg:px-20 lg:pt-40 lg:pb-20">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div className="container-max relative px-6">
        {badge && (
          <span className="inline-block rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-sky-300">
            {badge}
          </span>
        )}
        <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end">
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title} {highlight && <span className="text-sky-300">{highlight}</span>}
          </h1>
          <div className="border-l-2 border-sky-300 pl-6">
            <p className="text-base leading-relaxed text-white/75">{subtitle}</p>
            <Link
              href={ctaLink}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-sky-100"
            >
              {ctaText}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
