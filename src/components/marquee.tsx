import { cn } from "@/lib/utils";

export default function Marquee({
  items,
  reverse = false,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("overflow-hidden border-y border-border bg-surface py-4", className)}>
      <div className="marquee-fade-mask">
        <div className={cn("marquee-track", reverse && "reverse")}>
          {doubled.map((item, i) => (
            <span
              key={i}
              className="mx-6 font-mono text-sm font-bold uppercase tracking-wider text-muted-foreground/70 whitespace-nowrap"
            >
              {item} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
