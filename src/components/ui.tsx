import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { Link } from "react-router-dom";

/* ────────────────────────────────────────────────────────────
   Buttons
──────────────────────────────────────────────────────────── */
export const btnPrimary =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3.5 text-[13px] font-bold tracking-wide text-white shadow-[0_18px_44px_-20px_rgba(99,102,241,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_56px_-20px_rgba(124,58,237,1)] active:translate-y-0";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/12 bg-white/70 px-6 py-3.5 text-[13px] font-bold tracking-wide text-slate-800 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-white hover:text-indigo-700 hover:shadow-[0_20px_44px_-24px_rgba(99,102,241,0.7)]";
export const btnDark =
  "inline-flex items-center justify-center gap-2 rounded-full bg-foil px-6 py-3.5 text-[13px] font-bold tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-200 hover:shadow-[0_20px_44px_-18px_rgba(253,230,138,0.6)]";
export const btnDarkGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[13px] font-bold tracking-wide text-white/85 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-foil/60 hover:bg-white/5 hover:text-foil";
export const btnSmall =
  "inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5";

export const inputCls =
  "w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none backdrop-blur transition-all duration-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10";
export const inputDark =
  "w-full rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-foil/60 focus:ring-4 focus:ring-foil/10";

/* ────────────────────────────────────────────────────────────
   Reveal on scroll
──────────────────────────────────────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -50px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/* ────────────────────────────────────────────────────────────
   Pill badge
──────────────────────────────────────────────────────────── */
export function Pill({
  children,
  tone = "violet",
  className = "",
}: {
  children: ReactNode;
  tone?: "violet" | "glass" | "gold" | "dark";
  className?: string;
}) {
  const tones = {
    violet: "border-indigo-300/60 bg-indigo-50/80 text-indigo-700",
    glass: "border-white/70 bg-white/70 text-slate-700",
    gold: "border-amber-300/40 bg-amber-400/12 text-amber-200",
    dark: "border-slate-900/10 bg-white/70 text-slate-600",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-xl ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/* ────────────────────────────────────────────────────────────
   Numbered editorial section with hairline rail
──────────────────────────────────────────────────────────── */
export function Section({
  id,
  index,
  label,
  children,
  dark = false,
  className = "",
}: {
  id?: string;
  index: string;
  label: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={`relative ${className}`}>
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-[112px_minmax(0,1fr)]">
          <div
            className={`hidden lg:block border-l ${dark ? "border-white/12" : "border-slate-900/12"}`}
            aria-hidden="true"
          >
            <div className="sticky top-28 py-3 pl-5">
              <div className={`eyebrow tnum ${dark ? "text-foil" : "text-indigo-600"}`}>{index}</div>
              <div
                className={`mt-3 max-w-[70px] text-[10px] font-semibold uppercase leading-[1.5] tracking-[0.18em] ${
                  dark ? "text-slate-500" : "text-slate-500"
                }`}
              >
                {label}
              </div>
            </div>
          </div>
          <div className="lg:pl-10">
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <span className={`eyebrow tnum ${dark ? "text-foil" : "text-indigo-600"}`}>{index}</span>
              <span className={`h-px w-8 ${dark ? "bg-white/20" : "bg-slate-900/15"}`} />
              <span className={`eyebrow ${dark ? "text-slate-500" : "text-slate-400"}`}>{label}</span>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Count-up stat
──────────────────────────────────────────────────────────── */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 1500,
  className = "",
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVal(to);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting || done.current) return;
          done.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 4);
            setVal(to * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const display = to >= 1000 ? Math.round(val).toLocaleString("en-US") : Math.round(val).toString();

  return (
    <span ref={ref} className={`tnum ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/* ────────────────────────────────────────────────────────────
   Router-aware CTA
──────────────────────────────────────────────────────────── */
export function LinkBtn({
  to,
  children,
  variant = "primary",
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "dark" | "darkGhost";
  className?: string;
}) {
  const map = { primary: btnPrimary, ghost: btnGhost, dark: btnDark, darkGhost: btnDarkGhost };
  return (
    <Link to={to} className={`${map[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Hairline({ dark = false }: { dark?: boolean }) {
  return <div className={`h-px w-full ${dark ? "bg-white/10" : "bg-slate-900/10"}`} />;
}
