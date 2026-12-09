import ScrollReveal from "@/components/scroll-reveal";
import FaqIntro from "@/components/faq/faq-intro";
import FaqList from "@/components/faq/faq-list";
import { FAQJsonLd } from "@/components/json-ld";
import { faqs } from "@/lib/faqs";

export default function FAQSection() {
  return (
    <section className="section-padding" aria-labelledby="faq-heading">
      <FAQJsonLd faqs={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
      <div className="container-max grid gap-10 px-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <FaqIntro />
        <ScrollReveal delay={0.15}>
          <FaqList />
        </ScrollReveal>
      </div>
    </section>
  );
}
