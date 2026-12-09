import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

export default function FaqIntro() {
  return (
    <ScrollReveal className="lg:sticky lg:top-28 lg:self-start">
      <span className="bracket-label">FAQ</span>
      <h2 id="faq-heading" className="display-heading mt-4 text-3xl text-foreground sm:text-4xl lg:text-5xl">
        Frequently Asked <span className="gradient-text">Questions</span>
      </h2>
      <p className="mt-4 max-w-sm text-sm text-muted-foreground">
        Everything you need to know before reaching out. Still have questions? We&apos;re one message away.
      </p>

      <div className="mt-8 max-w-sm rounded-2xl bg-primary p-6 text-primary-foreground">
        <MessageCircle size={24} aria-hidden />
        <p className="mt-3 font-display text-base font-bold">Still have a question?</p>
        <Link href="/contact" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold hover:underline">
          Contact us <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </ScrollReveal>
  );
}
