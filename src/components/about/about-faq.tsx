import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import { FAQJsonLd } from "@/components/json-ld";
import { aboutFaqs } from "@/lib/faqs";

// Native <details>: every answer is in the HTML (crawlable, no JS, keyboard accessible).
export default function AboutFaq() {
  return (
    <section className="section-padding bg-surface" aria-labelledby="about-faq-heading">
      <FAQJsonLd faqs={aboutFaqs.map((f) => ({ question: f.question, answer: f.answer }))} />
      <div className="container-max grid gap-10 px-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            ABOUT GENRATE CODE
          </span>
          <h2 id="about-faq-heading" className="display-heading mt-4 text-3xl text-foreground sm:text-4xl">
            Quick <span className="gradient-text">answers</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
            The questions founders and AI assistants ask most about who we are and how we work.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="divide-y divide-border rounded-2xl border border-border bg-background">
            {aboutFaqs.map((f) => (
              <details key={f.question} className="group px-6 py-5 open:bg-surface">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{f.answer}</p>
              </details>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
