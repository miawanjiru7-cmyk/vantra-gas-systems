import { Link } from "react-router-dom";
import { ShieldCheck, Target, Eye, Award, Users, Zap, ArrowRight } from "lucide-react";
import technician from "@/assets/technician.jpg";
import pipes from "@/assets/pipes-abstract.jpg";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


const values = [
  { icon: ShieldCheck, h: "Safety First, Always", d: "No shortcut is worth a leak. Every decision is gated by safety." },
  { icon: Target, h: "Engineering Precision", d: "We measure, model, and verify before we touch a pipe." },
  { icon: Zap, h: "Modern Infrastructure", d: "Smart valves, telemetry, automation — built for this decade." },
  { icon: Award, h: "Code-Plus Standards", d: "We exceed every applicable code on every installation." },
];

const team = [
  { name: "Arjun Mehta", role: "Chief Engineer", bio: "20+ years in industrial gas systems." },
  { name: "Sofia Reyes", role: "Head of Safety", bio: "Former lead inspector, national gas board." },
  { name: "David Chen", role: "Commercial Director", bio: "Hospitality & cloud kitchen specialist." },
  { name: "Priya Nair", role: "Field Operations", bio: "Manages 40+ certified install teams." },
];

const stats = [
  ["12+", "Years operating"],
  ["2,400", "Installations"],
  ["68", "Certified technicians"],
  ["0", "Major incidents"],
];

const certs = [
  "ISO 9001:2015 Quality",
  "ISO 45001 Occupational Safety",
  "National Gas Board Certified",
  "ASME B31.8 Pipeline Code",
  "OSHA 30 — All Field Staff",
  "Commercial Kitchen NFPA 96",
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-30">
          <img src={pipes} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>About Vantra</SectionLabel>
            <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl leading-[0.95]">
              We engineer gas systems<br />the way modern infrastructure<br /><span className="text-gradient-ember">should be built.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Vantra was founded by engineers frustrated with the state of gas
              installation work. Today we run one of the most safety-instrumented
              gas reticulation practices in the region — from luxury homes to
              industrial kitchens.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-6">
          {[
            { icon: Target, label: "Mission", text: "To eliminate preventable gas incidents through engineering rigor, smart instrumentation, and uncompromising installation standards." },
            { icon: Eye, label: "Vision", text: "A future where every home, kitchen, and commercial space runs on intelligent, self-monitoring gas infrastructure." },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 0.1}>
              <div className="glass rounded-2xl p-10 h-full">
                <m.icon className="h-7 w-7 text-ember" />
                <div className="mt-5 font-mono text-[11px] tracking-[0.25em] text-muted-foreground">{m.label.toUpperCase()}</div>
                <p className="mt-3 font-display text-2xl leading-snug">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-y border-border bg-charcoal/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Core Values</SectionLabel>
            <h2 className="mt-4 font-display text-4xl md:text-5xl max-w-2xl">The principles that gate every install.</h2>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.h} delay={i * 0.07}>
                <div className="glass rounded-xl p-6 h-full">
                  <v.icon className="h-6 w-6 text-ember" />
                  <h3 className="mt-5 font-display text-lg">{v.h}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(([n, l], i) => (
            <Reveal key={l} delay={i * 0.08}>
              <div className="text-center md:text-left">
                <div className="font-display text-5xl md:text-6xl text-gradient-ember font-bold">{n}</div>
                <p className="mt-2 text-sm text-muted-foreground">{l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-24 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>The Team</SectionLabel>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Engineers, inspectors, and field experts.</h2>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07}>
                <div className="group">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-border">
                    <img src={technician} alt={p.name} loading="lazy" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  </div>
                  <h3 className="mt-4 font-display text-lg">{p.name}</h3>
                  <p className="text-xs font-mono tracking-wider text-ember uppercase">{p.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{p.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Certifications</SectionLabel>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Documented. Audited. Verifiable.</h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certs.map((c, i) => (
              <Reveal key={c} delay={i * 0.04}>
                <div className="glass rounded-lg px-5 py-4 flex items-center gap-3">
                  <Award className="h-4 w-4 text-ember shrink-0" />
                  <span className="text-sm">{c}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-14 flex flex-col sm:flex-row gap-3 items-start">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-ember text-primary-foreground font-semibold ember-glow">
                Work with us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/projects" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md glass">
                See our work <Users className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
