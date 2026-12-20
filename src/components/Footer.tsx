import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { useApp } from "../lib/store";
import { Logo } from "./Navbar";
import { HQ } from "../lib/data";

const COLS = [
  {
    title: "Programs",
    links: [
      { label: "JEE Advanced · Elite", to: "/courses" },
      { label: "NEET · Genesis Medical", to: "/courses" },
      { label: "Foundation 8–10", to: "/courses" },
      { label: "Mindco Executive", to: "/courses" },
      { label: "Diagnostic Quiz", to: "/assessment" },
    ],
  },
  {
    title: "Institute",
    links: [
      { label: "Mentors & Faculty", to: "/mentors" },
      { label: "Hall of Fame", to: "/results" },
      { label: "Campus Visit", to: "/contact" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export default function Footer() {
  const { open, toast } = useApp();

  return (
    <footer className="grain relative overflow-hidden bg-ink pt-16 text-slate-300 sm:pt-20">
      <div className="orb -left-24 top-10 h-72 w-72 bg-indigo-600/25" />
      <div className="orb -right-20 bottom-24 h-64 w-64 bg-amber-500/12" />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              A coaching &amp; mentorship institute for the next generation — and the executives already leading it.
              Bengaluru headquarters, four global branches.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-foil/30 bg-foil/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-foil">
                Est. 2001
              </span>
              <span className="rounded-full border border-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                42,800 Alumni
              </span>
            </div>
          </div>

          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="eyebrow mb-4 text-foil">{c.title}</h3>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="eyebrow mb-4 text-foil">Admissions Desk</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>{HQ.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <a href={`tel:${HQ.admissions.replace(/\s/g, "")}`} className="tnum transition hover:text-white">
                  {HQ.admissions}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <a href={`mailto:${HQ.email}`} className="transition hover:text-white">
                  {HQ.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => open("enroll")}
                className="rounded-full bg-foil px-5 py-2.5 text-[12px] font-bold text-ink transition hover:bg-amber-200"
              >
                Enroll Now
              </button>
              <button
                onClick={() => toast("Prospectus queued", "The 2026–27 prospectus will reach your inbox shortly.", "gold")}
                className="rounded-full border border-white/15 px-5 py-2.5 text-[12px] font-bold text-slate-300 transition hover:border-foil/50 hover:text-foil"
              >
                Get Prospectus
              </button>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="pointer-events-none select-none overflow-hidden py-6" aria-hidden="true">
          <div className="whitespace-nowrap text-center font-display text-[16vw] font-black leading-[0.85] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(253,230,138,0.22)]">
            ARCH INSTITUTE
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:flex-row">
          <span>© 2026 ARCH Institute · All rights reserved</span>
          <div className="flex gap-5">
            <button onClick={() => toast("Privacy policy", "Opening the institute's privacy policy.", "info")} className="transition hover:text-foil">
              Privacy
            </button>
            <button onClick={() => toast("Terms of enrolment", "Opening enrolment terms for 2026–27.", "info")} className="transition hover:text-foil">
              Terms
            </button>
            <Link to="/contact" className="transition hover:text-foil">
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
