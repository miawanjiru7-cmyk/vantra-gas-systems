import { Link } from "react-router-dom";
import { AlertTriangle, Cpu, ShieldCheck, ArrowRight, Zap, Radio, Gauge, AlertOctagon, Award, FileCheck, Users } from "lucide-react";
import pipes from "@/assets/pipes-abstract.jpg";
import smartValve from "@/assets/smart-valve.jpg";
import technician from "@/assets/technician.jpg";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


const realityItems = [
  { h: "Rubber hoses behind cooktops", d: "Found in 60% of older installs. Degrades, splits, and leaks silently." },
  { h: "Exposed gas lines in living spaces", d: "A single impact can rupture pipe. Should always be concealed and protected." },
  { h: "DIY couplings & teflon-only joints", d: "Without proper jointing compound, micro-leaks are inevitable within months." },
  { h: "No isolation valves per appliance", d: "Means shutting off the whole house to service a single line." },
  { h: "Cooktops with no shut-off solenoid", d: "Leaving a burner on after a power cut releases continuous unburned gas." },
  { h: "Uninspected commercial kitchens", d: "NFPA 96 requires documented testing. Most kitchens haven't tested in years." },
];

const tech = [
  { icon: AlertOctagon, h: "Emergency Stop Systems", d: "Master cutoff triggered by fire panel, seismic sensor, or app." },
  { icon: Zap, h: "Smart Shut-Off Valves", d: "Failsafe-closed solenoids that cut flow in milliseconds." },
  { icon: Radio, h: "Multi-Point Leak Sensors", d: "Catalytic + IR sensors covering every gas-bearing zone." },
  { icon: Gauge, h: "Pressure Monitoring", d: "Continuous line pressure telemetry with anomaly alerts." },
];

const trust = [
  { icon: Award, h: "Technician Certifications", d: "Every field engineer carries National Gas Board licensing and OSHA 30." },
  { icon: FileCheck, h: "Documented Procedures", d: "Every install ships with a signed test report and a digital service log." },
  { icon: ShieldCheck, h: "Compliance Standards", d: "ISO 9001, ISO 45001, ASME B31.8, NFPA 96 — fully audited." },
  { icon: Users, h: "Customer Success Stories", d: "2,400+ installs across hospitality, residential, and industrial clients." },
];

export default function Safety() {
  return (
    <div>
      <section className="relative pt-36 pb-20">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Safety Education</SectionLabel>
            <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl leading-[0.95]">
              Understand what's behind<br />your wall. <span className="text-gradient-ember">It matters.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Three things you should know about gas safety: what's actually wrong
              in most installations, what modern technology fixes it, and how to
              verify the people doing the work.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PILLAR 1 — REALITY CHECK */}
      <section className="py-24 border-y border-border bg-gradient-to-b from-destructive/10 to-transparent">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-destructive/20 grid place-items-center">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <SectionLabel>Pillar 01 · Reality Check</SectionLabel>
            </div>
            <h2 className="mt-5 font-display text-4xl md:text-5xl max-w-3xl">The unsafe installs hiding in plain sight.</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Most gas hazards aren't dramatic. They're quiet, slow, and entirely
              preventable. Here's what we find most often when we audit existing
              installations.
            </p>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {realityItems.map((r, i) => (
              <Reveal key={r.h} delay={i * 0.05}>
                <div className="glass rounded-xl p-6 h-full border-l-2 border-destructive">
                  <div className="font-mono text-[10px] tracking-[0.25em] text-destructive">RISK / {String(i + 1).padStart(2, "0")}</div>
                  <h3 className="mt-3 font-display text-lg">{r.h}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PILLAR 2 — TECH */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 hidden lg:block">
          <img src={smartValve} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/70 to-background" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-ember/20 grid place-items-center">
                <Cpu className="h-5 w-5 text-ember" />
              </div>
              <SectionLabel>Pillar 02 · Tech Showcase</SectionLabel>
            </div>
            <h2 className="mt-5 font-display text-4xl md:text-5xl max-w-3xl">The technology that makes gas effortlessly safe.</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Smart instrumentation has redefined what "safe" means. Vantra installs
              ship with the same monitoring backbone you'd expect from industrial
              infrastructure.
            </p>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 gap-5 lg:max-w-2xl">
            {tech.map((t, i) => (
              <Reveal key={t.h} delay={i * 0.07}>
                <div className="glass-strong rounded-xl p-6 h-full">
                  <t.icon className="h-6 w-6 text-ember" />
                  <h3 className="mt-4 font-display text-lg">{t.h}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PILLAR 3 — TRUST */}
      <section className="py-24 border-y border-border bg-charcoal/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-secondary grid place-items-center">
                <ShieldCheck className="h-5 w-5 text-ember" />
              </div>
              <SectionLabel>Pillar 03 · Trust & Credibility</SectionLabel>
            </div>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">Verified work, by verifiable people.</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              You shouldn't have to take a contractor's word for it. Vantra
              documents everything — credentials, test reports, sign-offs — and
              hands it to you in a service log you can show your insurer.
            </p>
            <div className="mt-8 relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
              <img src={technician} alt="Certified technician" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </Reveal>
          <div className="space-y-4">
            {trust.map((t, i) => (
              <Reveal key={t.h} delay={i * 0.05}>
                <div className="glass rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-md bg-secondary grid place-items-center text-ember shrink-0">
                      <t.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg">{t.h}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{t.d}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal>
            <div className="relative glass-strong rounded-2xl p-10 md:p-14 text-center noise overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-ember/15 to-transparent" />
              <div className="relative">
                <h2 className="font-display text-3xl md:text-4xl">Want to know what's behind your wall?</h2>
                <p className="mt-4 text-muted-foreground">A free safety audit gives you facts, not estimates.</p>
                <Link to="/contact" className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-ember text-primary-foreground font-semibold ember-glow">
                  Book Free Safety Audit <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* faint corner image for visual depth */}
      <div className="hidden">
        <img src={pipes} alt="" />
      </div>
    </div>
  );
}
