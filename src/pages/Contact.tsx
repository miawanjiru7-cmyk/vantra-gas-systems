import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, ShieldAlert, Send, CheckCircle2 } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/Reveal";


export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="relative pt-36 pb-16">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
            <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl leading-[0.95]">
              Book your <span className="text-gradient-ember">free safety audit.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Tell us about your property. A certified engineer will be in touch
              within one business day to schedule a complimentary on-site inspection.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="glass-strong rounded-2xl p-8 md:p-10"
            >
              {sent ? (
                <div className="py-16 text-center">
                  <CheckCircle2 className="h-12 w-12 text-ember mx-auto" />
                  <h3 className="mt-5 font-display text-2xl">Request received.</h3>
                  <p className="mt-2 text-muted-foreground">An engineer will reach out within one business day.</p>
                </div>
              ) : (
                <>
                  <div className="font-mono text-[11px] tracking-[0.25em] text-ember">REQUEST FORM</div>
                  <h2 className="mt-3 font-display text-3xl">Tell us about your project</h2>
                  <div className="mt-8 grid sm:grid-cols-2 gap-5">
                    <Field label="Full name" name="name" required />
                    <Field label="Phone number" name="phone" type="tel" required />
                    <Field label="Email" name="email" type="email" required className="sm:col-span-2" />
                    <div className="sm:col-span-2">
                      <Label>Property type</Label>
                      <select required className="mt-2 w-full bg-input border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-ember transition">
                        <option value="">Select property type</option>
                        <option>Residential — single home</option>
                        <option>Residential — apartment / condo</option>
                        <option>Residential — multi-unit building</option>
                        <option>Commercial — restaurant / kitchen</option>
                        <option>Commercial — hotel / hospitality</option>
                        <option>Institutional — school / hospital</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <Label>Message</Label>
                      <textarea
                        rows={5}
                        placeholder="Tell us what you need — install, audit, retrofit, or emergency."
                        className="mt-2 w-full bg-input border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-ember transition resize-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-md bg-ember text-primary-foreground font-semibold ember-glow hover:opacity-90 transition"
                  >
                    Request Free Safety Audit <Send className="h-4 w-4" />
                  </button>
                </>
              )}
            </form>
          </Reveal>

          {/* Info column */}
          <div className="lg:col-span-2 space-y-4">
            <Reveal>
              <div className="glass rounded-2xl p-7 border-l-2 border-destructive">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-5 w-5 text-destructive" />
                  <div className="font-mono text-[11px] tracking-[0.25em] text-destructive">24/7 EMERGENCY</div>
                </div>
                <h3 className="mt-3 font-display text-2xl">Suspect a leak?</h3>
                <a href="tel:+15554827700" className="mt-3 block font-display text-3xl text-foreground hover:text-ember transition">
                  +1 (555) 482-7700
                </a>
                <p className="mt-2 text-xs text-muted-foreground">Certified responder dispatched 24/7.</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="glass rounded-2xl p-7 space-y-5">
                <Info icon={MapPin} label="Office">1450 Industrial Way, Suite 300<br />Engineering District</Info>
                <Info icon={Phone} label="General">+1 (555) 482-7711</Info>
                <Info icon={Mail} label="Email">safety@vantragas.com</Info>
                <Info icon={Clock} label="Hours">
                  Mon–Fri · 8:00 – 19:00<br />
                  Sat · 9:00 – 14:00<br />
                  Emergency · 24/7
                </Info>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-border h-64 glass relative">
                <iframe
                  title="Office location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4194%2C37.7649%2C-122.3994%2C37.7849&layer=mapnik"
                  className="absolute inset-0 h-full w-full grayscale invert opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-ember/10 to-transparent pointer-events-none" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{children}</span>;
}

function Field({
  label, name, type = "text", required, className = "",
}: { label: string; name: string; type?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full bg-input border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-ember transition"
      />
    </div>
  );
}

function Info({ icon: Icon, label, children }: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-9 w-9 rounded-md bg-secondary grid place-items-center text-ember shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
        <div className="mt-1 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
