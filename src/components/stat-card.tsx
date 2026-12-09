"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import CountUp from "@/components/count-up";

type Props = { value: number; suffix?: string; label: string };

export default function StatCard({ value, suffix = "", label }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  return (
    <div
      ref={cardRef}
      className="card-surface group relative overflow-hidden p-8 text-center hover:-translate-y-1 motion-reduce:hover:translate-y-0"
    >
      <div className="display-heading gradient-text text-5xl sm:text-6xl">
        <CountUp value={value} suffix={suffix} />
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      {/* Accent line that draws in once the card is visible */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent transition-transform duration-[1600ms] ease-out motion-reduce:transition-none ${
          inView || reduceMotion ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </div>
  );
}
