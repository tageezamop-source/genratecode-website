import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

export default function ServiceList() {
  return (
    <section className="section-padding">
      <div className="container-max grid gap-5 px-6 md:grid-cols-6">
        {services.map((s, i) => {
          const Icon = s.icon;
          const dark = i === 0;
          return (
            <Link
              key={s.title}
              href={s.link}
              className={`group flex flex-col rounded-3xl border p-8 transition hover:-translate-y-1 hover:shadow-xl ${
                i < 2 ? "md:col-span-3" : "md:col-span-2"
              } ${dark ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground"}`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Icon size={22} />
                </span>
                <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h3 className="mt-8 font-display text-lg font-bold">{s.title}</h3>
              <p className={`mt-3 text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>{s.description}</p>
              <p className={`mt-auto pt-6 text-xs font-semibold ${dark ? "text-sky-300" : "text-accent"}`}>{s.points.slice(0, 3).join(" · ")}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
