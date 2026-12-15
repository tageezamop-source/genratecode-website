import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CTABanner from "@/components/cta-banner";
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld";
import { blogPosts, getBlogPost } from "@/lib/blog-posts";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seoTitle,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
    },
  };
}

const dateFormat = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          url: `${siteConfig.url}/blog/${post.slug}`,
          mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
          author: { "@id": `${siteConfig.url}/#organization` },
          publisher: { "@id": `${siteConfig.url}/#organization` },
        }}
      />

      <section className="relative overflow-hidden bg-primary pt-32 pb-14 text-primary-foreground md:px-6 lg:px-20 lg:pt-40">
        <div className="container-max relative px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft size={16} />
            All articles
          </Link>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-sky-300">
            {dateFormat.format(new Date(post.date))} · {post.readingMinutes} min read
          </p>
        </div>
      </section>

      <article className="md:px-6 lg:px-20">
        <div className="container-max px-6 py-16 lg:py-20">
          <div className="max-w-3xl">
            {post.sections.map((section, index) => (
              <div key={index} className={index === 0 ? "" : "mt-10"}>
                {section.heading && (
                  <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">{section.heading}</h2>
                )}
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p
                    key={pIndex}
                    className={`${section.heading || pIndex > 0 ? "mt-4" : ""} text-base leading-relaxed text-muted-foreground ${index === 0 ? "text-lg" : ""}`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <Link
              href={post.cta.href}
              className="group mt-12 inline-flex items-center gap-2 rounded-full bg-cta px-8 py-3.5 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90"
            >
              {post.cta.text}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <p className="mt-10 text-sm text-muted-foreground">
              Looking for a development partner?{" "}
              <Link href="/software-development-perth" className="font-semibold text-accent hover:underline">
                See how we work with businesses across Greater Perth
              </Link>
              .
            </p>
          </div>
        </div>
      </article>

      <CTABanner
        title="Have a project in"
        highlight="Perth?"
        subtitle="Tell us what you want to build. We reply within 24 hours with next steps and a fixed-price quote."
      />
    </>
  );
}
