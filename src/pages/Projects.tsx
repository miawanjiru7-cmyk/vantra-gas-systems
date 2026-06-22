import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import commercialKitchen from "@/assets/commercial-kitchen.jpg";
import residential from "@/assets/residential.jpg";
import technician from "@/assets/technician.jpg";
import smartValve from "@/assets/smart-valve.jpg";
import pipes from "@/assets/pipes-abstract.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


type Cat = "All" | "Commercial" | "Residential" | "Retrofit" | "Smart Systems";

const projects: { img: string; cat: Exclude<Cat, "All">; title: string; sub: string; metric: string }[] = [
  { img: commercialKitchen, cat: "Commercial", title: "Atelier Hotel · Kitchen Overhaul", sub: "5-star hotel, 180 covers", metric: "0 downtime · 4 weeks" },
  { img: residential, cat: "Residential", title: "Solace Towers · Full Reticulation", sub: "24-floor luxury apartments", metric: "312 units served" },
  { img: smartValve, cat: "Smart Systems", title: "Mira Residences · Smart Shut-Off", sub: "Retrofit smart valves", metric: "150ms response" },
  { img: technician, cat: "Retrofit", title: "Heritage Bakery · Legacy Upgrade", sub: "1970s installation replaced", metric: "100% code-plus" },
  { img: pipes, cat: "Commercial", title: "Cloud Kitchen Hub · 12 Units", sub: "Manifolded gas distribution", metric: "200kW total load" },
  { img: heroKitchen, cat: "Residential", title: "Private Villa · Concealed Reticulation", sub: "Designer kitchen install", metric: "Invisible piping" },
];

const cats: Cat[] = ["All", "Commercial", "Residential", "Retrofit", "Smart Systems"];

const studies = [
  {
    client: "Atelier Hotel Group",
    problem: "Aging gas system flagged by insurer; required modernization without closing the kitchen.",
    solution: "Phased overnight install, parallel pipe routing, smart manifold + emergency shut-off integrated to fire panel.",
    result: "Zero service hours lost. Insurance premium reduced 22%. Re-certified for 10 years.",
  },
  {
    client: "Solace Residences",
    problem: "312 apartments needed individual gas metering, smart isolation, and centralized leak detection.",
    solution: "Riser-based reticulation with per-unit smart valves and a building-wide sensor grid feeding a single facilities dashboard.",
    result: "Full handover in 9 months. Building scored highest safety rating in city audit.",
  },
];

export default function Projects() {
  const [active, setActive] = useState<Cat>("All");
  const visible = projects.filter((p) => active === "All" || p.cat === active);

  return (
    <div>
      <section className="relative pt-36 pb-16">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Selected Work</SectionLabel>
            <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl leading-[0.95]">
              Installations that prove<br /><span className="text-gradient-ember">engineering matters.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap gap-2">
              {cats.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    active === c
                      ? "bg-ember text-primary-foreground ember-glow"
                      : "glass hover:bg-secondary/50 text-muted-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-border"
                >
                  <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-ember">{p.cat.toUpperCase()}</span>
                    <h3 className="mt-2 font-display text-xl leading-tight">{p.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{p.sub}</p>
                    <p className="mt-3 font-mono text-[11px] text-foreground/70">{p.metric}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-24 border-y border-border bg-charcoal/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Case Studies</SectionLabel>
            <h2 className="mt-4 font-display text-4xl md:text-5xl max-w-2xl">How we solve complex installations.</h2>
          </Reveal>
          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            {studies.map((s, i) => (
              <Reveal key={s.client} delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 h-full">
                  <div className="font-mono text-[11px] tracking-[0.25em] text-ember">CLIENT</div>
                  <h3 className="mt-2 font-display text-2xl">{s.client}</h3>
                  <dl className="mt-6 space-y-5 text-sm">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">PROBLEM</dt>
                      <dd className="mt-1.5 text-muted-foreground leading-relaxed">{s.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">SOLUTION</dt>
                      <dd className="mt-1.5 text-muted-foreground leading-relaxed">{s.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-ember">RESULT</dt>
                      <dd className="mt-1.5 text-foreground leading-relaxed">{s.result}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-ember text-primary-foreground font-semibold ember-glow">
                Start your project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
