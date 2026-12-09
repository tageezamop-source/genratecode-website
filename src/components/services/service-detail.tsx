import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Service } from "@/lib/services";

type Props = { id: string; service: Service; hidden: boolean };

export default function ServiceDetail({ id, service, hidden }: Props) {
  const Icon = service.icon;
  return (
    <div
      id={id}
      className={`rounded-3xl border border-white/15! bg-white/5 p-7 lg:sticky lg:top-24 lg:self-start lg:col-start-2 lg:row-span-full lg:row-start-1 lg:p-12 ${
        hidden ? "hidden" : "flex flex-col"
      }`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Icon size={26} />
      </span>
      <h3 className="mt-6 font-display text-2xl font-bold text-white lg:text-3xl">{service.title}</h3>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">{service.description}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {service.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-sm text-white/90">
            <Check size={18} className="mt-0.5 shrink-0 text-sky-300" aria-hidden />
            {point}
          </li>
        ))}
      </ul>
      <Link
        href={service.link}
        className="mt-10 inline-flex items-center gap-2 self-start rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 hover:bg-sky-100"
      >
        {service.link === "/contact" ? "Talk to us" : "See details"}
        <ArrowRight size={16} aria-hidden />
      </Link>
    </div>
  );
}
