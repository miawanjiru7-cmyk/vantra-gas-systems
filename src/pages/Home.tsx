import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck, Zap, Activity, Award, ArrowRight, Flame,
  Gauge, Radio, Wrench, Building2, Home as HomeIcon, AlertOctagon,
} from "lucide-react";
import heroKitchen from "@/assets/hero-kitchen.jpg";
import commercialKitchen from "@/assets/commercial-kitchen.jpg";
import smartValve from "@/assets/smart-valve.jpg";
import technician from "@/assets/technician.jpg";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


const trustItems = [
  { icon: Award, label: "Certified Technicians" },
  { icon: Radio, label: "Leak Detection Systems" },
  { icon: Zap, label: "Emergency Shut-Off" },
  { icon: ShieldCheck, label: "Industry Compliance" },
];

const services = [
  { icon: HomeIcon, title: "Residential Reticulation", desc: "Hidden, code-compliant gas distribution for modern homes & apartments." },
  { icon: Building2, title: "Commercial Kitchens", desc: "Restaurant, hotel & institutional gas infrastructure built to scale." },
  { icon: AlertOctagon, title: "Emergency Shut-Off", desc: "Automated isolation valves that cut gas flow within milliseconds." },
  { icon: Radio, title: "Leak Detection", desc: "24/7 monitoring sensors with instant alerts to your devices." },
  { icon: Wrench, title: "Retrofitting", desc: "Replace unsafe legacy installations with engineered modern systems." },
  { icon: Gauge, title: "Maintenance Contracts", desc: "Annual pressure testing, inspections, and certified compliance." },
];

const projects = [
  { img: commercialKitchen, tag: "COMMERCIAL", title: "5-Star Hotel Kitchen Overhaul" },
  { img: technician, tag: "INFRASTRUCTURE", title: "Multi-Building Reticulation" },
  { img: smartValve, tag: "SAFETY UPGRADE", title: "Smart Shut-Off Retrofit" },
];

const stats = [
  { num: "0", label: "Reported leaks across active sites" },
  { num: "2,400+", label: "Installations engineered" },
  { num: "150ms", label: "Average shut-off response" },
  { num: "100%", label: "Compliance pass rate" },
];

export default function Home() {
  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="relative min-h-screen pt-20">
        <div className="absolute inset-0">
          <img
            src={heroKitchen}
            alt="Smart luxury kitchen with gas control system"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
            width={1920}
            height={1280}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
          <div className="absolute inset-0 grid-bg opacity-50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 lg:pt-36 pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <SectionLabel>Smart Gas Infrastructure · Est. 2014</SectionLabel>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="mt-6 font-display font-bold text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight"
            >
              Zero Leaks.<br />
              <span className="text-gradient-ember">Total Protection.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed"
            >
              Smart Gas Reticulation and Automated Safety Systems for modern homes
              and commercial spaces. Engineered for precision. Built for trust.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row gap-3"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-ember text-primary-foreground font-semibold ember-glow hover:opacity-90 transition"
              >
                Book Free Safety Audit <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md glass hover:bg-secondary/60 transition font-semibold"
              >
                Explore Solutions
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {trustItems.map((t) => (
                <div key={t.label} className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <div className="h-8 w-8 rounded-md glass grid place-items-center text-ember">
                    <t.icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium leading-tight">{t.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-ember/20 blur-3xl rounded-full" />
              <div className="relative glass-strong rounded-2xl p-6 noise">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">LIVE · SAFETY MONITOR</span>
                  </div>
                  <Flame className="h-4 w-4 text-ember" />
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    ["Main supply pressure", "21.3 mbar", "nominal"],
                    ["Kitchen valve", "OPEN", "stable"],
                    ["Leak sensors (12)", "ALL CLEAR", "ok"],
                    ["Emergency cutoff", "ARMED", "ready"],
                  ].map(([k, v, s]) => (
                    <div key={k} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                      <span className="text-xs text-muted-foreground">{k}</span>
                      <div className="text-right">
                        <div className="font-mono text-sm">{v}</div>
                        <div className="text-[10px] text-ember uppercase tracking-wider">{s}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-ember"
                    initial={{ width: 0 }}
                    animate={{ width: "82%" }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] text-muted-foreground">SYSTEM HEALTH · 82%</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>What We Engineer</SectionLabel>
            <div className="mt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl max-w-2xl">
                A complete safety stack, designed end-to-end.
              </h2>
              <Link to="/services" className="text-sm text-ember hover:underline inline-flex items-center gap-1">
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="group relative h-full glass rounded-xl p-7 hover:border-ember/40 transition overflow-hidden">
                  <div className="absolute -top-20 -right-20 h-40 w-40 bg-ember/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative">
                    <div className="h-11 w-11 rounded-md bg-secondary grid place-items-center text-ember">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    <Link
                      to="/services"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-ember hover:gap-2.5 transition-all"
                    >
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative py-28 border-y border-border bg-charcoal/30">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 bg-ember/20 blur-3xl rounded-full" />
              <img
                src={smartValve}
                alt="Precision-engineered smart shut-off valve"
                loading="lazy"
                width={1280}
                height={1280}
                className="relative rounded-2xl border border-border"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <SectionLabel>Why Vantra</SectionLabel>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">
              Engineering precision is not optional.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              We build gas systems the way modern infrastructure should be built —
              instrumented, redundant, and continuously monitored. Every joint is
              pressure-tested. Every valve is rated. Every install is signed off by
              certified engineers.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {[
                ["Engineered Redundancy", "Dual isolation, fail-safe valves on every line."],
                ["Instrumented Always", "Realtime telemetry from sensor to dashboard."],
                ["Code-Plus Standards", "We exceed local code on every installation."],
                ["24/7 Response", "Average emergency dispatch under 45 minutes."],
              ].map(([h, d]) => (
                <div key={h} className="border-l-2 border-ember pl-4">
                  <h4 className="font-display text-sm">{h}</h4>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Featured Projects</SectionLabel>
            <h2 className="mt-4 font-display text-4xl md:text-5xl max-w-3xl">
              Engineered for the spaces that demand zero compromise.
            </h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <Link to="/projects" className="group block relative aspect-[4/5] rounded-xl overflow-hidden border border-border">
                  <img src={p.img} alt={p.title} loading="lazy" width={1280} height={1600}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-ember">{p.tag}</span>
                    <h3 className="mt-2 font-display text-xl leading-tight">{p.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-28 border-y border-border bg-gradient-to-br from-charcoal/40 to-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-4 gap-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div>
                <div className="font-display text-5xl md:text-6xl text-gradient-ember font-bold">{s.num}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Reveal>
            <div className="relative rounded-2xl overflow-hidden glass-strong p-10 md:p-16 text-center noise">
              <div className="absolute inset-0 bg-gradient-to-br from-ember/15 via-transparent to-transparent" />
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-64 bg-ember/30 blur-3xl rounded-full" />
              <div className="relative">
                <Activity className="h-10 w-10 text-ember mx-auto" />
                <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl">
                  Your gas system deserves<br className="hidden md:inline" /> an audit.
                </h2>
                <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
                  We'll inspect, pressure-test, and certify your existing installation
                  — completely free. No obligation. Just facts.
                </p>
                <Link
                  to="/contact"
                  className="mt-9 inline-flex items-center gap-2 px-7 py-4 rounded-md bg-ember text-primary-foreground font-semibold ember-glow hover:opacity-90 transition"
                >
                  Book Free Safety Audit <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
