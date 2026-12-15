import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { blogPosts } from "@/lib/blog-posts";

const title = "Software & AI Insights for Perth Businesses";
const description =
  "Practical guides on custom software, AI automation and MVP development for businesses and founders across Greater Perth.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
};

const dateFormat = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <PageHero badge="Blog" title="Insights for" highlight="Perth businesses" subtitle={description} />

      <section className="md:px-6 lg:px-20">
        <div className="container-max grid gap-6 px-6 py-16 md:grid-cols-2 lg:grid-cols-3 lg:py-20">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {dateFormat.format(new Date(post.date))} · {post.readingMinutes} min read
              </p>
              <h2 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-foreground">
                {post.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Read article
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner
        title="Have a project in"
        highlight="Perth?"
        subtitle="Tell us what you want to build. We reply within 24 hours with next steps and a fixed-price quote."
      />
    </>
  );
}
