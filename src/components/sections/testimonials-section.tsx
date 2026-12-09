import Image from "next/image";
import { Star } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

const testimonials = [
  {
    quote:
      "Genrate Code didn't just build our product — they helped us think through it. From shaping the MVP to launching a scalable platform, their team brought clarity and speed at every step.",
    name: "Brent Stutz",
    role: "Chief Strategy Officer · Outcomes",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
  },
  {
    quote:
      "Their AI expertise completely changed how we use our data. What started as a concept turned into production-ready AI features that now drive real decisions across our platform.",
    name: "Jack Holmes",
    role: "Co-Founder & Executive Chairman · Emerge",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    quote:
      "Working with Genrate Code felt like having our own in-house team. Every sprint brought visible progress, and every demo aligned with our goals — smooth, structured, transparent.",
    name: "Zoe Eaton",
    role: "Chief Executive Officer · Defeat Diabetes",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face",
  },
];

// Server component: three static cards, no carousel state or timers to ship to the browser.
export default function TestimonialsSection() {
  return (
    <section className="section-padding" aria-labelledby="reviews-heading">
      <div className="container-max px-6">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            CLIENT FEEDBACK
          </span>
          <h2 id="reviews-heading" className="display-heading mt-4 text-3xl text-foreground sm:text-4xl lg:text-5xl">
            What founders <span className="gradient-text">say.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1} className="h-full">
              <figure className="flex h-full flex-col rounded-[20px] border border-border bg-surface p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_30px_60px_-40px_rgba(3,105,161,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8">
                <div className="flex gap-0.5 text-[#e8a33d]" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star key={s} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-foreground sm:mt-6 sm:text-base">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                  <Image
                    src={t.image}
                    alt=""
                    width={44}
                    height={44}
                    className="size-11 shrink-0 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display text-[15px] font-semibold text-foreground">{t.name}</p>
                    <p className="text-[13px] text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
