"use client";

import FaqItem from "@/components/faq/faq-item";
import { Accordion } from "@/components/ui/accordion";
import { faqs } from "@/lib/faqs";

export default function FaqList() {
  return (
    <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
      {faqs.map((faq, i) => (
        <FaqItem key={faq.question} index={i} question={faq.question} answer={faq.answer} />
      ))}
    </Accordion>
  );
}
