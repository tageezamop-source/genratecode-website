"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

export interface CaseStudy {
  tag: string;
  title: string;
  summary: string;
  metrics: string[];
  challenge: string;
  solution: string;
  results: string;
  tech: string[];
  url?: string;
  /** Optional screenshot shown at the top of the card (path under /public). */
  image?: string;
}

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface md:grid md:grid-cols-[15rem_1fr]">
      <div className="grid grid-cols-2 content-center gap-4 bg-primary p-6 text-white md:row-span-2 md:grid-cols-1">
        {study.metrics.map((m) => (
          <span key={m} className="border-l-2 border-sky-300 pl-3 font-display text-sm font-bold">
            {m}
          </span>
        ))}
      </div>
      <div className="p-6 lg:p-8">
        {study.image && (
          <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src={study.image}
              alt={`${study.title} website screenshot`}
              fill
              sizes="(min-width: 768px) 640px, 100vw"
              className="object-cover object-top"
            />
          </div>
        )}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="rounded-full border border-accent/30 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              {study.tag}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-foreground">
              {study.title}
            </h3>
          </div>
          {study.url && (
            <a
              href={`https://${study.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent transition-colors hover:text-foreground"
            >
              See Live <ArrowUpRight size={12} />
            </a>
          )}
        </div>

        <p className="mt-3 text-sm text-muted-foreground">{study.summary}</p>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground"
        >
          {open ? "Hide Details" : "Read Full Case Study"}
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Always rendered in the DOM (visibility toggled via CSS grid-rows) so full
          content is present in static HTML for crawlers that don't run JS. */}
      <div
        className="grid border-t border-border bg-background/40 transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="space-y-5 p-6 lg:p-8">
            <div>
              <span className="bracket-label">THE CHALLENGE</span>
              <p className="mt-2 text-xs text-muted-foreground">{study.challenge}</p>
            </div>
            <div>
              <span className="bracket-label">WHAT WE BUILT</span>
              <p className="mt-2 text-xs text-muted-foreground">{study.solution}</p>
            </div>
            <div>
              <span className="bracket-label">OUTCOME</span>
              <p className="mt-2 text-xs text-muted-foreground">{study.results}</p>
            </div>
            <div>
              <span className="bracket-label">TECHNOLOGIES</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {study.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
