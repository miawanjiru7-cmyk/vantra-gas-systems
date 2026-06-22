import { Link } from "react-router-dom";
import { Home, Building2, AlertOctagon, Radio, Wrench, Gauge, Check, ArrowRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


const services = [
  {
    icon: Home,
    title: "Residential Gas Reticulation",
    desc: "Modern hidden gas distribution systems for homes and apartments. Concealed copper runs, recessed isolation, and discreet smart valves preserve interior design.",
    benefits: ["Concealed installation", "Smart per-room isolation", "Code-plus joinery", "Aesthetic-first finish"],
    process: ["Site survey & 3D plan", "Pressure-test simulation", "Certified install", "Commissioning & training"],
  },
  {
    icon: Building2,
    title: "Commercial Kitchen Systems",
    desc: "Gas infrastructure for restaurants, hotels, schools, institutions, and cloud kitchens. Sized, redundant, and built for continuous heavy-load service.",
    benefits: ["Sized for full-load demand", "Manifolded redundancy", "NFPA 96 compliant", "Documented for inspection"],
    process: ["Load modeling", "Engineered drawings", "Phased installation", "Annual recertification"],
  },
  {
    icon: AlertOctagon,
    title: "Emergency Shut-Off Systems",
    desc: "Automated gas isolation designed to instantly stop gas flow during emergencies — fire, seismic event, or detected leak. Sub-second response engineered in.",
    benefits: ["~150ms cutoff response", "Seismic + thermal triggers", "Failsafe-closed valves", "Mobile alerting"],
    process: ["Risk mapping", "Valve placement design", "Wiring + commissioning", "Drill verification"],
  },
  {
    icon: Radio,
    title: "Gas Leak Detection",
    desc: "Advanced leak detection and continuous safety monitoring. Multi-point sensors, telemetry, and 24/7 dashboard with instant escalation to your phone.",
    benefits: ["Multi-sensor coverage", "24/7 telemetry", "Mobile push alerts", "Audit log & reporting"],
    process: ["Coverage analysis", "Sensor placement", "Dashboard setup", "Quarterly calibration"],
  },
  {
    icon: Wrench,
    title: "Retrofitting & Upgrades",
    desc: "Replace unsafe rubber hoses, exposed lines, and outdated installations with engineered modern systems — without tearing down your space.",
    benefits: ["Minimal disruption", "Legacy line removal", "Modern smart valves", "Full re-certification"],
    process: ["Inspection report", "Upgrade roadmap", "Phased replacement", "Post-install audit"],
  },
  {
    icon: Gauge,
    title: "Maintenance Contracts",
    desc: "Annual inspections, pressure testing, and compliance maintenance. Documented service history that satisfies insurers, regulators, and operators.",
    benefits: ["Annual pressure test", "Inspection certificates", "Priority emergency response", "Compliance documentation"],
    process: ["Onboarding audit", "Scheduled site visits", "Live reporting portal", "Renewal review"],
  },
];

export default function Services() {
  return (
    <div>
      <section className="relative pt-36 pb-20">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Services</SectionLabel>
            <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl leading-[0.95]">
              Engineered solutions, <span className="text-gradient-ember">end to end.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              From a single residential cooktop line to multi-floor commercial
              reticulation, every Vantra install is engineered, documented, and
              certified.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={0.05}>
              <article className="relative glass rounded-2xl p-8 md:p-12 grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                  <div className="h-14 w-14 rounded-xl bg-secondary grid place-items-center text-ember">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <div className="mt-4 font-mono text-[11px] tracking-[0.25em] text-muted-foreground">
                    SERVICE / {String(i + 1).padStart(2, "0")}
                  </div>
                  <h2 className="mt-3 font-display text-3xl">{s.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{s.desc}</p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-ember text-primary-foreground text-sm font-semibold ember-glow hover:opacity-90 transition"
                  >
                    Request a quote <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-mono text-[11px] tracking-[0.25em] text-ember">KEY BENEFITS</h3>
                  <ul className="mt-4 space-y-2.5">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex gap-2.5 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-ember shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-mono text-[11px] tracking-[0.25em] text-ember">INSTALLATION PROCESS</h3>
                  <ol className="mt-4 space-y-3">
                    {s.process.map((p, idx) => (
                      <li key={p} className="flex gap-3 text-sm">
                        <span className="font-mono text-xs text-ember w-6">0{idx + 1}</span>
                        <span className="text-muted-foreground">{p}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
