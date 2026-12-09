"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type Props = { value: number; suffix?: string; duration?: number; delay?: number };

/* Counts from 0 to `value` when scrolled into view (once). The number is written
   straight to the DOM node each frame, so counting causes zero React re-renders.
   The server HTML already holds the final value (SEO, no-JS, reduced motion). */
export default function CountUp({ value, suffix = "", duration = 1.8, delay = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  // Park at zero until the number is seen, so it never flashes its final value first.
  useEffect(() => {
    if (!reduceMotion && ref.current) ref.current.textContent = "0" + suffix;
  }, [reduceMotion, suffix]);

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduceMotion || !node) return;
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, suffix, duration, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {`${value}${suffix}`}
    </span>
  );
}
