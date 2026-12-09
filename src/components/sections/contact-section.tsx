"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import { siteConfig } from "@/lib/site-config";

const serviceOptions = [
  "MVP Development",
  "UI/UX Design",
  "AI Solutions",
  "Custom Software",
  "Team Augmentation",
  "Product Strategy",
  "Other",
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const toggleService = (s: string) =>
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = new FormData(e.currentTarget).get("hp_check");
    setSending(true);
    setFailed(false);
    try {
      const response = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, services: selected, message, hp_check: honeypot }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Message was not sent");
      setSubmitted(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-max px-6">
        <ScrollReveal>
          <h2 className="display-heading text-foreground" style={{ fontSize: "clamp(48px, 9vw, 120px)", lineHeight: 0.95 }}>
            Let&apos;s <span className="gradient-text">work</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm text-muted-foreground">
            Tell us what you&apos;re building. We&apos;ll reply with a clear scope, timeline, and fixed price within 24 hours.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
          <ScrollReveal>
            {submitted ? (
              <div className="card-surface p-12 text-center">
                <CheckCircle2 className="mx-auto text-accent" size={40} />
                <h3 className="display-heading mt-4 text-xl text-foreground">Message Sent!</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setSelected([]);
                    setMessage("");
                  }}
                  className="mt-6 text-sm font-semibold text-accent transition-colors hover:text-foreground"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="bracket-label mb-2 block">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Smith"
                    className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="bracket-label mb-2 block">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@company.com"
                    className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <span className="bracket-label mb-2 block">What do you need?</span>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleService(s)}
                        className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                          selected.includes(s)
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border text-muted-foreground hover:border-accent/30"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="bracket-label mb-2 block">
                    Tell me about your project
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={5000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe what you want to build..."
                    className="w-full resize-none rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  By submitting this form, you agree to our Privacy Policy.
                </p>
                <input type="text" name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {failed && (
                  <p role="alert" className="text-sm text-red-600">
                    Sorry, your message was not sent. Please try again or email us at{" "}
                    <a href={`mailto:${siteConfig.email}`} className="underline">
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-cta px-8 py-3.5 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90 disabled:cursor-wait disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send"}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </ScrollReveal>

          <div className="space-y-4">
            <ScrollReveal delay={0.1}>
              <div className="card-surface p-6">
                <h3 className="display-heading text-base text-foreground">
                  Schedule your free 30-minute call with one of our experts today.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We value long-term business relationships, and we&apos;re guessing you do too.
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group mt-4 inline-flex items-center gap-2 rounded-md bg-cta px-5 py-2.5 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90"
                >
                  Let&apos;s Talk <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="card-surface space-y-4 p-6">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone size={16} className="text-accent" /> {siteConfig.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail size={16} className="text-accent" /> {siteConfig.email}
                </a>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MapPin size={16} className="text-accent" aria-hidden="true" /> {siteConfig.address.display}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
