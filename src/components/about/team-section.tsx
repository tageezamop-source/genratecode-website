import Image from "next/image";
import ScrollReveal from "@/components/scroll-reveal";

const team = [
  { name: "Ahmad Raza", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=520&fit=crop&crop=face" },
  { name: "Sara Khan", role: "Head of Design", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=520&fit=crop&crop=face" },
  { name: "Usman Ali", role: "Chief Technology Officer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=520&fit=crop&crop=face" },
  { name: "Fatima Noor", role: "AI Engineer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=520&fit=crop&crop=face" },
  { name: "Hamza Sheikh", role: "Full Stack Engineer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=520&fit=crop&crop=face" },
];

export default function TeamSection() {
  return (
    <section id="team" className="section-padding" aria-labelledby="team-heading">
      <div className="container-max px-6">
        <ScrollReveal>
          <span className="bracket-label inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
            THE TEAM
          </span>
          <h2 id="team-heading" className="display-heading mt-4 text-3xl text-foreground sm:text-4xl lg:text-5xl">
            Meet the <span className="gradient-text">people</span> building your product
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Senior engineers and designers who work directly with you. Every line of code is written by the team you
            speak to.
          </p>
        </ScrollReveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((member, i) => (
            <li key={member.name}>
              <ScrollReveal delay={i * 0.07} className="h-full">
                <figure className="card-surface h-full overflow-hidden">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role} at Genrate Code`}
                      fill
                      sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="font-display text-sm font-semibold text-foreground">{member.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{member.role}</p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
