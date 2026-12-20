import { useEffect, useRef } from "react";

/* ────────────────────────────────────────────────────────────
   Hand-drawn book artwork (all paths authored here)
──────────────────────────────────────────────────────────── */
function OpenBook() {
  return (
    <svg viewBox="0 0 240 172" fill="none" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="fb-page-l" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0e7ff" />
        </linearGradient>
        <linearGradient id="fb-page-r" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ede9fe" />
        </linearGradient>
        <linearGradient id="fb-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <path
        d="M120 36C97 17 61 11 27 19c-6.6 1.5-11 7.4-11 14.2V130c0 8 7.2 14 15.1 13.1C61 139.7 95 145 120 163V36Z"
        fill="url(#fb-page-l)"
        stroke="#6366f1"
        strokeOpacity="0.5"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M120 36c23-19 59-25 93-17 6.6 1.5 11 7.4 11 14.2V130c0 8-7.2 14-15.1 13.1-29.9-2.4-63.9 2.9-88.9 20.9V36Z"
        fill="url(#fb-page-r)"
        stroke="#6366f1"
        strokeOpacity="0.5"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M120 36v127" stroke="#6366f1" strokeOpacity="0.7" strokeWidth="3.5" strokeLinecap="round" />
      <g stroke="#6366f1" strokeOpacity="0.32" strokeWidth="4.5" strokeLinecap="round">
        <path d="M40 56h56" />
        <path d="M40 74h56" />
        <path d="M40 92h40" />
        <path d="M144 56h56" />
        <path d="M144 74h56" />
        <path d="M144 92h40" />
      </g>
      <path d="M152 22v48l11-9.5L174 70V22" fill="url(#fb-ribbon)" fillOpacity="0.9" />
    </svg>
  );
}

function ClosedBook() {
  return (
    <svg viewBox="0 0 200 250" fill="none" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="fb-cover" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="fb-spine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4338ca" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <g transform="rotate(-11 100 125)">
        <rect x="66" y="26" width="112" height="196" rx="10" fill="#eef2ff" stroke="#6366f1" strokeOpacity="0.45" strokeWidth="2.5" />
        <rect x="34" y="34" width="126" height="196" rx="12" fill="url(#fb-cover)" stroke="#4f46e5" strokeOpacity="0.6" strokeWidth="2.5" />
        <rect x="34" y="34" width="30" height="196" rx="12" fill="url(#fb-spine)" />
        <rect x="56" y="34" width="8" height="196" fill="#312e81" fillOpacity="0.35" />
        <path d="M84 92h58M84 112h58M84 132h38" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="6" strokeLinecap="round" />
        <path d="M113 58l5.4 11.4 12.6 1.6-9.3 8.7 2.5 12.5-11.2-6.1-11.2 6.1 2.5-12.5-9.3-8.7 12.6-1.6L113 58Z" fill="#fde68a" />
      </g>
    </svg>
  );
}

function BookStack() {
  return (
    <svg viewBox="0 0 220 170" fill="none" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="fb-s1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="fb-s2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5b4fc" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <g transform="rotate(-4 110 85)">
        <rect x="24" y="104" width="172" height="34" rx="9" fill="url(#fb-s1)" stroke="#6d28d9" strokeOpacity="0.45" strokeWidth="2.5" />
        <rect x="24" y="104" width="172" height="10" rx="5" fill="#ffffff" fillOpacity="0.55" />
        <rect x="38" y="66" width="152" height="34" rx="9" fill="url(#fb-s2)" stroke="#4338ca" strokeOpacity="0.45" strokeWidth="2.5" />
        <rect x="38" y="66" width="152" height="10" rx="5" fill="#ffffff" fillOpacity="0.55" />
        <rect x="54" y="26" width="124" height="34" rx="9" fill="#fde68a" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="54" y="26" width="124" height="10" rx="5" fill="#ffffff" fillOpacity="0.7" />
        <path d="M74 46h44" stroke="#b45309" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────
   Scroll-reactive floating layer
──────────────────────────────────────────────────────────── */
type BookSpec = {
  node: React.ReactNode;
  cls: string;
  phase: number; // radians offset so the books never move in lockstep
  dir: number; // -1 / 1
  depth: number; // parallax amplitude
  base: number; // resting rotation (deg)
};

const BOOKS: BookSpec[] = [
  { node: <OpenBook />, cls: "right-[2%] top-[12vh] w-[140px] sm:w-[220px]", phase: 0, dir: 1, depth: 74, base: -7 },
  { node: <ClosedBook />, cls: "left-[3%] top-[46vh] w-[92px] sm:w-[150px]", phase: 2.1, dir: -1, depth: 58, base: 6 },
  { node: <BookStack />, cls: "right-[8%] bottom-[8vh] w-[104px] sm:w-[164px]", phase: 4.2, dir: 1, depth: 44, base: -3 },
];

export default function FloatingBooks() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let target = window.scrollY;
    let current = window.scrollY;

    const paint = () => {
      current += (target - current) * 0.085;
      const settled = Math.abs(target - current) < 0.15;

      refs.current.forEach((el, i) => {
        if (!el) return;
        const b = BOOKS[i];
        const y = Math.sin(current * 0.0011 + b.phase) * b.depth;
        const rot = b.base + Math.sin(current * 0.0009 + b.phase) * 16 * b.dir;
        const scale = 1 + Math.sin(current * 0.0007 + b.phase) * 0.05;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      if (settled) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(paint);
    };

    const onScroll = () => {
      target = window.scrollY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden" aria-hidden="true">
      {BOOKS.map((b, i) => (
        <div
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`absolute will-change-transform ${b.cls}`}
          style={{ opacity: 0.5 }}
        >
          <div className="floaty h-full w-full drop-shadow-[0_28px_40px_rgba(79,70,229,0.18)]" style={{ animationDelay: `${b.phase * 400}ms` }}>
            {b.node}
          </div>
        </div>
      ))}
    </div>
  );
}
