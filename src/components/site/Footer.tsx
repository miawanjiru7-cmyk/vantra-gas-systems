import { Link } from "react-router-dom";
import { Flame, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border bg-gradient-to-b from-background to-charcoal/40">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-ember/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-md bg-gradient-ember grid place-items-center">
              <Flame className="h-[18px] w-[18px] text-background" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-sm tracking-wider">VANTRA</span>
              <span className="font-mono text-[10px] text-muted-foreground tracking-[0.2em]">GAS·SYSTEMS</span>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Smart gas reticulation and automated safety systems engineered for modern
            residential and commercial spaces.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-mono tracking-[0.2em] text-muted-foreground uppercase">Navigate</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Services", "/services"],
              ["Projects", "/projects"],
              ["Safety Education", "/safety"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-muted-foreground hover:text-ember transition">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono tracking-[0.2em] text-muted-foreground uppercase">Services</h4>
          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            <li>Residential Reticulation</li>
            <li>Commercial Kitchens</li>
            <li>Emergency Shut-Off</li>
            <li>Leak Detection</li>
            <li>Safety Audits</li>
            <li>Maintenance Contracts</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono tracking-[0.2em] text-muted-foreground uppercase">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 mt-0.5 text-ember" />
              <span>+1 (555) 482-7700<br /><span className="text-xs">24/7 Emergency</span></span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 mt-0.5 text-ember" />
              <span>safety@vantragas.com</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 mt-0.5 text-ember" />
              <span>1450 Industrial Way<br />Suite 300, Engineering District</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Vantra Gas Systems. All rights reserved.</p>
          <p className="font-mono tracking-wider">CERTIFIED · COMPLIANT · ENGINEERED</p>
        </div>
      </div>
    </footer>
  );
}
