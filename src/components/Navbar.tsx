import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Sparkles, Phone, Mail, MapPin } from "lucide-react";
import { useApp } from "../lib/store";
import { btnPrimary, btnGhost } from "./ui";
import { HQ, TRUST } from "../lib/data";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/mentors", label: "Mentors" },
  { to: "/results", label: "Results" },
  { to: "/assessment", label: "Diagnostic Quiz" },
  { to: "/contact", label: "Contact" },
];

export function Logo({
  dark = false,
  compact = false,
  large = false,
}: {
  dark?: boolean;
  compact?: boolean;
  large?: boolean;
}) {
  return (
    <Link to="/" className="group flex items-center gap-2.5 sm:gap-3" aria-label="ARCH Institute home">
      <span
        className={`relative grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-600 shadow-[0_12px_28px_-14px_rgba(99,102,241,1)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:rotate-[-9deg] group-hover:scale-105 ${
          large ? "h-10 w-10 sm:h-11 sm:w-11" : "h-10 w-10"
        }`}
      >
        <svg viewBox="0 0 32 32" className={large ? "h-6 w-6 sm:h-7 sm:w-7" : "h-6 w-6"} aria-hidden="true">
          <path d="M16 5 5.5 27h4.6L16 12.6 21.9 27h4.6L16 5Z" fill="#fff" fillOpacity="0.95" />
          <path d="M11.4 21.6h9.2l1.9 4H9.5l1.9-4Z" fill="#FDE68A" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className={`block font-display font-black tracking-[-0.035em] ${large ? "text-[22px] sm:text-[25px]" : "text-[19px]"} ${
              dark ? "text-white" : "text-slate-900"
            }`}
          >
            ARCH
            <span
              className={`ml-1 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent transition-opacity duration-500 group-hover:opacity-70 ${
                large ? "hidden sm:inline" : ""
              }`}
            >
              Institute
            </span>
          </span>
          <span
            className={`mt-1 block text-[9px] font-bold uppercase tracking-[0.28em] text-slate-500 ${
              dark ? "" : "hidden sm:block"
            }`}
          >
            Coaching &amp; Mentorship
          </span>
        </span>
      )}
    </Link>
  );
}

/* ── the navigation menu button: 3 lines → ×, with a label swap ── */
function MenuButton({
  open,
  onClick,
  className = "",
}: {
  open: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      className={`group relative flex items-center gap-3 rounded-full px-4 py-2.5 hover:-translate-y-0.5 ${
        open
          ? "border border-slate-900/15 bg-slate-900 text-white shadow-[0_18px_36px_-20px_rgba(15,23,42,0.8)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          : "glass-nav text-slate-800 hover:text-indigo-700"
      } ${className}`}
    >
      <span className="relative flex h-3.5 w-5 flex-col justify-between" aria-hidden="true">
        <span
          className={`h-[2px] w-full rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-y-[6px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
            open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
          }`}
        />
        <span
          className={`h-[2px] w-full rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "-translate-y-[6px] -rotate-45" : ""
          }`}
        />
      </span>

      <span className="relative block h-4 w-[54px] overflow-hidden text-[11.5px] font-bold uppercase leading-4 tracking-[0.18em]">
        <span
          className={`absolute inset-x-0 top-0 block whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "-translate-y-full" : "translate-y-0"
          }`}
        >
          Menu
        </span>
        <span
          className={`absolute inset-x-0 top-0 block whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-y-0" : "translate-y-full"
          }`}
        >
          Close
        </span>
      </span>
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ind, setInd] = useState({ left: 0, width: 0, ready: false });

  const navRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const progressRef = useRef<HTMLDivElement>(null);

  const { open } = useApp();
  const loc = useLocation();

  const measure = useCallback(() => {
    const container = navRef.current;
    const el = itemRefs.current[loc.pathname];
    if (!container || !el) return;
    const c = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setInd({ left: r.left - c.left, width: r.width, ready: true });
  }, [loc.pathname]);

  /* slide the shared indicator under the active link */
  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready.then(() => measure()).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => setMenuOpen(false), [loc.pathname]);

  /* scroll state + reading progress, one frame at a time */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* lock the page + escape to close */
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mounted ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className={`glass-masthead ${scrolled ? "glass-masthead--scrolled" : ""}`}>
          <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6">
            {/* ── meta row · collapses as the page moves ── */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex items-center justify-between gap-4 border-b border-slate-900/10 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Admissions open · 2026–27
                  </span>
                  <span className="hidden items-center gap-5 lg:flex">
                    <span>41 Cathedral Road, Bengaluru</span>
                    <a
                      href={`tel:${HQ.admissions.replace(/\s/g, "")}`}
                      className="tnum transition hover:text-indigo-700"
                    >
                      {HQ.admissions}
                    </a>
                    <span>Mon–Sat · 8 AM – 8 PM</span>
                    <span className="hidden xl:inline">· 4 global branches</span>
                  </span>
                  <span className="hidden shrink-0 sm:block lg:hidden">Bengaluru · Est. 2001</span>
                </div>
              </div>
            </div>

            {/* ── masthead row · oversized mark + numbered index ── */}
            <div className="flex items-center justify-between gap-4 py-3">
              <Logo large />

              <nav ref={navRef} className="relative hidden items-stretch xl:flex" aria-label="Primary">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 shadow-[0_8px_18px_-8px_rgba(99,102,241,1)] transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ left: ind.left, width: ind.width, opacity: ind.ready ? 1 : 0 }}
                />
                {LINKS.map((l, i) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    ref={(el) => {
                      itemRefs.current[l.to] = el;
                    }}
                    className={({ isActive }) =>
                      `group relative flex items-baseline gap-1.5 whitespace-nowrap border-l border-slate-900/10 px-3 py-1.5 transition-colors duration-300 ${
                        i === 0 ? "border-l-0 pl-0" : ""
                      } ${isActive ? "text-indigo-700" : "text-slate-600 hover:text-slate-900"}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`tnum text-[9px] font-bold tracking-[0.16em] transition-colors duration-300 ${
                            isActive ? "text-indigo-500" : "text-slate-500 group-hover:text-indigo-500"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[13px] font-semibold">{l.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <button onClick={() => open("enroll")} className={`${btnPrimary} hidden px-5! py-2.5! sm:inline-flex`}>
                  <Sparkles className="h-3.5 w-3.5 transition-transform duration-700 group-hover:rotate-180" />
                  Enroll Now
                </button>

                <MenuButton open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
              </div>
            </div>
          </div>

          {/* ── reading progress along the masthead's lower edge ── */}
          <div className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden" aria-hidden="true">
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600"
              style={{ transition: "transform 120ms linear" }}
            />
          </div>
        </div>
      </header>

      {/* ── full-screen navigation overlay ── */}
      <div
        className={`fixed inset-0 z-40 transition-[opacity,visibility] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-porcelain/90 backdrop-blur-2xl"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(60% 55% at 15% 20%, rgba(99,102,241,0.22), transparent 60%), radial-gradient(50% 50% at 85% 80%, rgba(147,51,234,0.18), transparent 65%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col overflow-y-auto px-5 pb-8 pt-28 sm:px-8 sm:pt-32">
          <div className="flex items-center gap-3">
            <span className="eyebrow text-indigo-600">Navigation</span>
            <span className="h-px flex-1 bg-gradient-to-r from-indigo-300/70 to-transparent" />
            <span className="eyebrow text-slate-500">06 destinations</span>
          </div>

          <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            {/* big editorial links */}
            <nav aria-label="Menu">
              {LINKS.map((l, i) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`group flex items-center gap-5 border-b border-slate-900/10 py-3.5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:py-4 ${
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                  style={{ transitionDelay: `${menuOpen ? 80 + i * 55 : 0}ms` }}
                >
                  <span className="eyebrow tnum w-7 shrink-0 text-indigo-500">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.9rem,5vw,3.4rem)] font-black leading-[1.05] tracking-[-0.04em] text-slate-900 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-indigo-600">
                    {l.label}
                  </span>
                  <ArrowRight className="ml-auto h-6 w-6 shrink-0 -translate-x-4 text-indigo-500 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              ))}
            </nav>

            {/* side panel */}
            <div
              className={`rounded-[26px] border border-white/80 bg-white/75 p-6 shadow-[0_50px_100px_-60px_rgba(30,27,75,0.7)] backdrop-blur-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-7 ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${menuOpen ? 260 : 0}ms` }}
            >
              <p className="eyebrow text-indigo-600">Admissions desk</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-3 text-slate-700">
                  <Phone className="h-4 w-4 text-indigo-500" />
                  <a href={`tel:${HQ.admissions.replace(/\s/g, "")}`} className="tnum font-semibold hover:text-indigo-700">
                    {HQ.admissions}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <Mail className="h-4 w-4 text-indigo-500" />
                  <a href={`mailto:${HQ.email}`} className="font-semibold hover:text-indigo-700">
                    {HQ.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  41 Cathedral Road, Bengaluru 560086
                </li>
              </ul>

              <div className="mt-6 grid gap-2.5">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    open("enroll");
                  }}
                  className={btnPrimary}
                >
                  <Sparkles className="h-4 w-4" />
                  Enroll Now
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    open("call");
                  }}
                  className={btnGhost}
                >
                  Book Free Call
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 border-t border-slate-900/10 pt-4">
                <p className="eyebrow text-slate-500">Alumni at</p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                  {TRUST.slice(0, 5).map((t) => (
                    <span key={t} className="font-display text-[15px] font-bold tracking-[-0.02em] text-slate-500">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
            <span>© 2026 ARCH Institute</span>
            <span className="text-slate-500">Mon–Sat · 8 AM – 8 PM IST</span>
          </div>
        </div>
      </div>
    </>
  );
}
