"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { AccordionContent, AccordionItem } from "@/components/ui/accordion";

type Props = { index: number; question: string; answer: string };

export default function FaqItem({ index, question, answer }: Props) {
  return (
    <AccordionItem
      value={"faq-" + index}
      className="rounded-2xl border border-border bg-surface px-5 transition-colors data-[state=open]:border-accent/50 data-[state=open]:shadow-md sm:px-6 [&_[role=region][data-state=closed]]:h-0"
    >
      <Accordion.Header>
        <Accordion.Trigger className="group flex w-full items-center gap-4 py-5 text-left">
          <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span className="flex-1 font-display text-sm font-bold text-foreground sm:text-base">{question}</span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-accent group-data-[state=open]:bg-accent group-data-[state=open]:text-accent-foreground">
            <Plus size={16} aria-hidden />
          </span>
        </Accordion.Trigger>
      </Accordion.Header>
      <AccordionContent className="pl-8 pr-4 text-sm leading-relaxed text-muted-foreground">{answer}</AccordionContent>
    </AccordionItem>
  );
}
