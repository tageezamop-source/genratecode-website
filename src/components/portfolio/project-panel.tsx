import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

type Props = { project: Project; image: string | null; first: boolean };

export default function ProjectPanel({ project, image, first }: Props) {
  const Icon = project.icon;
  return (
    <article
        tabIndex={0}
      className={`group relative h-72 min-w-0 overflow-hidden rounded-2xl border border-border bg-primary transition-[flex-grow] duration-500 ease-out lg:h-auto lg:basis-0 lg:hover:grow-[7]! lg:focus-visible:grow-[7]! ${
        first ? "lg:grow-[7] lg:group-hover/row:grow lg:group-has-[:focus-visible]/row:grow" : "lg:grow"
      }`}
    >
      {image ? (
        <Image
          src={image}
          alt={project.title + " screenshot"}
          fill
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center pb-24"
          style={{ background: "linear-gradient(160deg, " + project.accent + ", #0f172a 75%)" }}
        >
          <Icon size={72} strokeWidth={1.25} className="text-white/60" aria-hidden />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-accent-foreground">
        Live
      </span>

      {/* Vertical title while the panel is collapsed */}
      <span
        aria-hidden
        className={`absolute bottom-5 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap font-display text-sm font-bold text-white transition-opacity duration-300 [writing-mode:vertical-rl] group-hover:opacity-0! group-focus-visible:opacity-0! lg:block ${
          first ? "opacity-0 lg:group-hover/row:opacity-100" : ""
        }`}
      >
        {project.title}
      </span>

      <div
        className={`absolute inset-x-0 bottom-0 p-5 transition-opacity duration-300 lg:w-[26rem] lg:group-hover:opacity-100! lg:group-hover:delay-200 lg:group-focus-visible:opacity-100! ${
          first ? "lg:opacity-100 lg:group-hover/row:opacity-0" : "lg:pointer-events-none lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-focus-within:pointer-events-auto lg:group-focus-within:opacity-100"
        }`}
      >
        <span className="inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">
          {project.category}
        </span>
        <h3 className="mt-2 font-display text-xl font-bold text-white">{project.title}</h3>
        <p className="mt-1 text-sm leading-snug text-white/80">{project.description}</p>
        {project.url && (
          <a
            href={project.url}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white hover:underline"
          >
            Live site <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
