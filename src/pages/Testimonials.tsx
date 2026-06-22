import { Link } from "react-router-dom";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


const testimonials = [
  {
    name: "Anika Bhatia",
    role: "Homeowner",
    org: "Bandra West Residence",
    quote: "The install was so clean we forgot it happened. Smart valves, hidden lines, and a one-tap shutoff in the app. Worth every rupee.",
    rating: 5,
  },
  {
    name: "Marcus Holt",
    role: "Executive Chef",
    org: "Atelier Hotel Group",
    quote: "Vantra rebuilt our kitchen gas system over 8 nights without losing a single service. The compliance docs alone made our insurer change posture.",
    rating: 5,
  },
  {
    name: "Rohit Desai",
    role: "Property Developer",
    org: "Solace Towers",
    quote: "312 apartments. One handover. Zero callbacks in 14 months. They engineer like infrastructure people, not plumbers.",
    rating: 5,
  },
  {
    name: "Lina Park",
    role: "Restaurant Owner",
    org: "Mira Modern Korean",
    quote: "After a leak scare at our old space, we wouldn't open a new location without Vantra. Their leak detection has alerted us twice — both before anyone smelled a thing.",
    rating: 5,
  },
  {
    name: "James Okafor",
    role: "Facilities Director",
    org: "Grand Pacifica Hotel",
    quote: "The dashboard is what sold the board. We see every line, every valve, every sensor — across two properties — from one screen.",
    rating: 5,
  },
  {
    name: "Sara Kapoor",
    role: "Homeowner",
    org: "Powai Penthouse",
    quote: "Aesthetically, you can't tell anything is there. Functionally, it's the safest part of the home. Exactly what I wanted.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <div>
      <section className="relative pt-36 pb-20">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Client Stories</SectionLabel>
            <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl leading-[0.95]">
              Trusted by the people who<br /><span className="text-gradient-ember">demand more.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Homeowners, restaurateurs, developers, and hospitality groups on
              what it's like to work with Vantra.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-ember text-ember" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">4.9</span> · 487 verified reviews
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <article className="glass rounded-2xl p-7 h-full flex flex-col relative overflow-hidden">
                <Quote className="absolute -top-4 -right-4 h-24 w-24 text-ember/5" />
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-ember text-ember" />
                  ))}
                </div>
                <p className="mt-5 text-foreground leading-relaxed relative">"{t.quote}"</p>
                <div className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-gradient-ember grid place-items-center font-display font-semibold text-background">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-display text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role} · {t.org}</div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal>
            <div className="glass-strong rounded-2xl p-10 text-center">
              <h2 className="font-display text-3xl md:text-4xl">Be our next success story.</h2>
              <p className="mt-3 text-muted-foreground">Start with a free audit. See for yourself.</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-ember text-primary-foreground font-semibold ember-glow">
                Book Free Safety Audit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
