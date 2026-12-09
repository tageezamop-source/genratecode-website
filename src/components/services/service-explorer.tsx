"use client";

import { useState } from "react";
import ServiceDetail from "@/components/services/service-detail";
import { services } from "@/lib/services";

// Pick a service on the left, read about it on the right.
// On small screens each button opens its detail directly underneath.
export default function ServiceExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-2 lg:grid-flow-col lg:grid-cols-[2fr_3fr] lg:grid-rows-[repeat(11,auto)] lg:gap-x-10">
      {services.map((s, i) => {
        const selected = i === active;
        return (
          <div key={s.title} className="contents">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-expanded={selected}
              aria-controls={"service-" + i}
              className={`flex items-center gap-4 rounded-xl border px-5 py-3.5 text-left text-sm font-semibold transition-colors lg:col-start-1 ${
                selected ? "border-sky-300! bg-white text-slate-900" : "border-white/15! text-white/75 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </button>
            <ServiceDetail id={"service-" + i} service={s} hidden={!selected} />
          </div>
        );
      })}
    </div>
  );
}
