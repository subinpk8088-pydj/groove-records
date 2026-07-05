import { Disc3, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream pt-16 pb-8 mt-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Disc3 size={22} className="text-mustard" strokeWidth={1.75} />
              <span className="font-display text-2xl tracking-tight">Groove</span>
            </div>
            <p className="font-body text-cream/60 text-sm leading-relaxed max-w-xs">
              A record shop for people who still want the sleeve, the
              liner notes, and the pop of a needle drop.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-mustard mb-4">
              Visit
            </p>
            <div className="flex items-start gap-2 text-sm text-cream/70 mb-3">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              <span>212 Elm Street<br />Asheville, NC 28801</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-cream/70">
              <Clock size={15} className="mt-0.5 shrink-0" />
              <span>Tue–Sun, 11am–7pm</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-mustard mb-4">
              Contact
            </p>
            <div className="flex items-center gap-2 text-sm text-cream/70">
              <Mail size={15} className="shrink-0" /> hello@groove.example
            </div>
          </div>
        </div>

        <div className="border-t border-cream/15 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-mono text-[11px] text-cream/40">
            &copy; {new Date().getFullYear()} Groove Records.
          </p>
          <p className="font-mono text-[11px] text-cream/40">
            Handle with care. Store upright.
          </p>
        </div>
      </div>
    </footer>
  );
}
