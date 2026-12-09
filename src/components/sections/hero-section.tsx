"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroCanvas from "@/components/hero-canvas";
import CountUp from "@/components/count-up";

const headlineWords = ["Software", "that", "moves", "your", "business"];

const trustStats = [
  { label: "Projects delivered", number: <CountUp value={20} suffix="+" delay={0.7} /> },
  { label: "Engineers & designers", number: <CountUp value={50} suffix="+" delay={0.8} /> },
  {
    label: "Typical MVP timeline",
    number: (
      <>
        <CountUp value={4} delay={0.9} />–<CountUp value={8} delay={0.9} /> wks
      </>
    ),
  },
];

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-16">
      <HeroCanvas />

      <div className="container-max relative z-[2] px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="bracket-label">AI-Powered Software Development</span>
          </motion.div>

          {/* Words rise in one after another; the last word then shimmers continuously. */}
          <h1 className="display-heading mx-auto mt-6 text-4xl sm:text-5xl lg:text-6xl">
            {headlineWords.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
                {" "}
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="hero-shimmer inline-block"
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1 + headlineWords.length * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                forward
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            We help founders and companies go from idea to a working, scalable product —
            MVP development, AI automation, and custom software, delivered on fixed
            timelines you can plan around.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-cta px-7 py-3.5 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90"
            >
              Start a project
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:text-accent"
            >
              See our work
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-border pt-8"
        >
          {trustStats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-2xl font-bold text-foreground sm:text-3xl">{s.number}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
