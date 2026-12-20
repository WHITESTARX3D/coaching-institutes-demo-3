import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Play,
  MapPin,
  Phone,
  Mail,
  Clock,
  GraduationCap,
  Users,
  FlaskConical,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "../lib/store";
import { Section, Pill, Reveal, Counter, btnPrimary, btnGhost, btnDark, btnDarkGhost, LinkBtn } from "../components/ui";
import { TRUST, HQ } from "../lib/data";

/* ─────────────────────────────────────────────────────── HERO */
function Hero() {
  const { open, toast } = useApp();
  return (
    <section className="relative overflow-hidden pb-14 pt-4 sm:pb-24">
      <div className="orb -left-40 -top-24 h-[460px] w-[460px] bg-indigo-500/20" />
      <div className="orb -right-32 top-32 h-[420px] w-[420px] bg-purple-500/18" />
      <div className="orb bottom-0 left-1/3 h-64 w-64 bg-amber-300/25" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 0%, #000 25%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_1fr] lg:gap-8">
          {/* Copy */}
          <div>
            <Reveal>
              <Pill>
                <span aria-hidden="true">✨</span> Future Focused Learning
              </Pill>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-6 font-display text-[clamp(2.7rem,7.4vw,5.4rem)] font-black leading-[0.92] tracking-[-0.045em] text-slate-900">
                Learn <span className="grad-violet">Smarter.</span>
                <br />
                Grow <span className="grad-violet">Faster.</span>
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-600">
                ARCH Institute pairs <strong className="font-bold text-slate-900">ex-IITian and AIIMS faculty</strong> with a
                diagnostic-first study system — so every hour you study is an hour that moves your rank.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/assessment" className={btnPrimary}>
                  Start Learning
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/courses" className={btnGhost}>
                  <Play className="h-3.5 w-3.5" />
                  Explore Courses
                </Link>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="mt-11 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-900/10 pt-6">
                {[
                  { v: <Counter to={10} suffix="K+" />, l: "Students Trained" },
                  { v: <Counter to={96} suffix="%" />, l: "Success Rate" },
                  { v: <span className="tnum">AIR 1</span>, l: "Ranks Secured" },
                ].map((s, i) => (
                  <div key={i} className={i > 0 ? "border-l border-slate-900/10 pl-4" : ""}>
                    <dt className="font-display text-[26px] font-black tracking-[-0.03em] text-slate-900 sm:text-[32px]">
                      {s.v}
                    </dt>
                    <dd className="mt-1 text-[11px] font-bold uppercase leading-tight tracking-[0.14em] text-slate-500">
                      {s.l}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Layered collage */}
          <Reveal delay={160} className="relative">
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="group relative overflow-hidden rounded-[34px] border border-white/80 shadow-[0_50px_100px_-50px_rgba(30,27,75,0.65)]">
                <img
                  src="images/hero-main.jpg"
                  alt="Students collaborating in a sunlit ARCH study hall"
                  className="h-[380px] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04] sm:h-[500px]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                  <div>
                    <div className="eyebrow text-foil">Live cohort</div>
                    <p className="mt-1 font-display text-lg font-bold text-white">JEE Elite · Batch 14</p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    42 / 60 seats
                  </span>
                </div>
              </div>

              {/* Overlapping portrait card */}
              <div className="floaty absolute -left-3 bottom-24 hidden w-36 overflow-hidden rounded-3xl border border-white/80 shadow-[0_36px_70px_-34px_rgba(30,27,75,0.7)] sm:block lg:-left-10">
                <img
                  src="images/hero-side.jpg"
                  alt="Student studying with headphones"
                  className="h-48 w-full object-cover object-top"
                />
                <div className="glass px-3 py-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Focus hours</p>
                  <p className="tnum font-display text-lg font-black text-slate-900">6.5 / day</p>
                </div>
              </div>

              {/* Floating glass stat badge */}
              <div className="floaty-slow glass absolute -right-2 top-6 rounded-2xl px-4 py-3 sm:-right-6">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="tnum font-display text-xl font-black leading-none text-slate-900">10K+</p>
                    <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Trained</p>
                  </div>
                  <span className="h-8 w-px bg-slate-900/12" />
                  <div>
                    <p className="tnum font-display text-xl font-black leading-none text-indigo-600">96%</p>
                    <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Success</p>
                  </div>
                </div>
              </div>

              {/* Verified rank chip */}
              <button
                onClick={() => toast("Hall of fame", "Aarav Menon · AIR 4, JEE Advanced 2024.", "info")}
                className="floaty glass absolute -bottom-6 right-4 flex items-center gap-2 rounded-full px-4 py-2.5 text-left transition hover:-translate-y-1 sm:right-10"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-700">AIR 4 · Verified 2024</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Enrol strip */}
        <Reveal delay={200}>
          <div className="glass mt-14 flex flex-col items-start gap-4 rounded-3xl px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Admissions for the 2026–27 session are open</p>
                <p className="text-[13px] text-slate-500">Scholarships up to 60% · Diagnostic test takes 3 minutes</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => open("enroll")} className={btnPrimary}>
                Enroll Now
              </button>
              <Link to="/assessment" className={btnGhost}>
                Take the Quiz
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────── TRUST MARQUEE */
function Marquee() {
  return (
    <section aria-label="Trusted institutions" className="relative border-y border-slate-900/8 bg-white/60 py-6">
      <div className="mx-auto mb-5 max-w-[1280px] px-5 sm:px-8">
        <p className="eyebrow text-center text-slate-500">Our alumni now study &amp; work at</p>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((g) => (
            <div key={g} className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={g === 1}>
              {TRUST.map((t) => (
                <span
                  key={t}
                  className="flex shrink-0 items-center gap-3 font-display text-xl font-bold tracking-[-0.02em] text-slate-500 transition-colors hover:text-slate-900 sm:text-2xl"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/80" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────── 01 · NEXT GENERATION */
const METRICS = [
  { n: 120, suffix: "+", l: "Expert Mentors", d: "Ex-IITians, AIIMS doctors, INSEAD alumni" },
  { n: 35, suffix: "+", l: "Advanced Programs", d: "JEE, NEET, Foundation & executive tracks" },
  { n: 24, suffix: " yrs", l: "Of Teaching Craft", d: "Curriculum rebuilt every single year" },
  { n: 18, suffix: "", l: "Campus Hubs", d: "Bengaluru HQ + four global branches" },
];

function NextGen() {
  return (
    <Section index="01" label="Next generation" id="innovation" className="py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="group relative overflow-hidden rounded-[32px] border border-white/80 shadow-[0_50px_100px_-55px_rgba(30,27,75,0.7)]">
            <img
              src="images/nextgen.jpg"
              alt="Students collaborating around an interactive display"
              className="h-[320px] w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04] sm:h-[440px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/75 via-ink/15 to-transparent" />
            <div className="glass-dark absolute bottom-5 left-5 right-5 rounded-2xl p-4 sm:right-auto sm:w-[300px]">
              <div className="flex items-center gap-2 text-foil">
                <FlaskConical className="h-4 w-4" />
                <span className="eyebrow">Project studio</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every cohort ships a live research project — reviewed by a mentor, presented to a panel.
              </p>
            </div>
          </div>
          <div className="floaty glass absolute -right-3 -top-6 hidden rounded-2xl px-4 py-3 sm:block lg:-right-8">
            <p className="tnum font-display text-2xl font-black text-slate-900">
              <Counter to={96} suffix="%" />
            </p>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Clear their target</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Pill tone="dark">
              <Sparkles className="h-3 w-3" /> Premium Learning Experience
            </Pill>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-black leading-[0.98] tracking-[-0.04em] text-slate-900">
              Built For The <span className="grad-violet">Next Generation.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-600">
              No rote learning, no crowded halls. ARCH runs small, mentor-led cohorts where every student has a named
              faculty advisor, a weekly time audit and a diagnostic that tells the truth before the exam does.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-slate-900/10 bg-slate-900/10 sm:grid-cols-2">
            {METRICS.map((m, i) => (
              <Reveal key={m.l} delay={i * 80}>
                <div className="group h-full bg-white/85 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_60px_-40px_rgba(99,102,241,0.9)]">
                  <p className="font-display text-[40px] font-black leading-none tracking-[-0.04em] text-slate-900">
                    <Counter to={m.n} suffix={m.suffix} />
                  </p>
                  <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.12em] text-indigo-600">{m.l}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────────────────────────── 02 · POPULAR PROGRAMS */
const PROGRAMS = [
  {
    n: "01",
    tag: "Engineering",
    title: "JEE Preparation",
    blurb: "Advanced engineering entrance preparation built on daily problem sheets and rank-graded difficulty tiers.",
    points: ["40-problem sheet, graded nightly", "42 full-length simulations", "Ex-IITian faculty, 11:1 ratio"],
    to: "/courses",
    accent: "from-indigo-500 to-violet-600",
  },
  {
    n: "02",
    tag: "Medical",
    title: "NEET Coaching",
    blurb: "Medical entrance preparation with 3D anatomy tools, NCERT line-by-line mastery and doctor mentorship.",
    points: ["3D cadaveric anatomy lab", "AIIMS doctors on call", "Biology 360/360 toppers"],
    to: "/courses",
    accent: "from-violet-500 to-purple-600",
  },
  {
    n: "03",
    tag: "Classes 8–10",
    title: "Foundation Courses",
    blurb: "Olympiad, NTSE and logical reasoning for younger students — so Class 11 feels like a continuation.",
    points: ["NTSE MAT + SAT prep", "Weekly Olympiad sets", "Monthly parent review"],
    to: "/courses",
    accent: "from-purple-500 to-fuchsia-500",
  },
];

function Programs() {
  return (
    <Section index="02" label="Popular programs" id="programs" className="py-16 sm:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <h2 className="max-w-lg font-display text-[clamp(2rem,4vw,3.2rem)] font-black leading-[1] tracking-[-0.04em] text-slate-900">
            Popular Programs, <span className="italic text-indigo-600">chosen</span> by rankers.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <Link to="/courses" className="group inline-flex items-center gap-2 text-[13px] font-bold text-slate-500 transition hover:text-indigo-700">
            All 8 programmes
            <span className="grid h-8 w-8 place-items-center rounded-full border border-slate-900/12 transition group-hover:border-indigo-400 group-hover:bg-indigo-50">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PROGRAMS.map((p, i) => (
          <Reveal key={p.title} delay={i * 110}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/80 bg-white/75 p-7 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-indigo-200/70 hover:shadow-[0_44px_80px_-46px_rgba(99,102,241,0.95)]">
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent} opacity-70 transition-opacity group-hover:opacity-100`} />
              <div className="flex items-center justify-between">
                <span className="eyebrow tnum text-slate-500">{p.n}</span>
                <span className="rounded-full border border-indigo-200/70 bg-indigo-50/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-indigo-700">
                  {p.tag}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[26px] font-black leading-tight tracking-[-0.03em] text-slate-900">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-slate-600">{p.blurb}</p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-900/8 pt-5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link
                to={p.to}
                className="mt-6 inline-flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/70 px-4 py-3 text-[13px] font-bold text-slate-800 transition group-hover:border-indigo-400/60 group-hover:bg-indigo-50/70 group-hover:text-indigo-700"
              >
                Explore syllabus
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────────────────────────────────────────────── 03 · MINDCO DARK */
const MINDCO_STATS = [
  { n: 360, suffix: "K+", l: "Lives Impacted" },
  { n: 120, suffix: "K+", l: "Career Clarity" },
  { n: 98, suffix: "%", l: "Satisfaction" },
  { n: 25, suffix: "+ Yrs", l: "Coaching Exp." },
];

function Mindco() {
  const { open } = useApp();
  return (
    <section className="grain relative mt-16 overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="orb -left-32 top-10 h-96 w-96 bg-indigo-600/30" />
      <div className="orb -right-24 bottom-0 h-80 w-80 bg-amber-400/15" />
      <div className="relative">
        <Section index="03" label="Mindco executive" dark>
          <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal className="relative">
              <div className="relative overflow-hidden rounded-[32px] border border-foil/20 shadow-[0_60px_120px_-60px_rgba(0,0,0,1)]">
                <img
                  src="images/mindco.jpg"
                  alt="Mindco executive coach in studio lighting"
                  className="h-[380px] w-full object-cover object-top sm:h-[500px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="glass-dark absolute inset-x-5 bottom-5 rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2.5">
                      {["MK", "DO", "AN", "VS"].map((a, i) => (
                        <span
                          key={a}
                          className={`grid h-8 w-8 place-items-center rounded-full border-2 border-ink text-[10px] font-bold text-white ${
                            ["bg-indigo-500", "bg-violet-600", "bg-purple-500", "bg-amber-500"][i]
                          }`}
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <div>
                      <p className="tnum font-display text-lg font-black leading-none text-white">130k+</p>
                      <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        People joined
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <Pill tone="gold">Mindco · Executive &amp; Life Coaching</Pill>
                <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-black leading-[0.98] tracking-[-0.04em] text-white">
                  Align Your Career With The{" "}
                  <span className="bg-gradient-to-r from-foil via-amber-200 to-foil bg-clip-text text-transparent">
                    Life You Truly Want.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-400">
                  For founders, operators and leaders at a crossroads. Six weeks of structured introspection, market
                  mapping and honest feedback — delivered by coaches who have sat in the same chair.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button onClick={() => open("enroll")} className={btnDark}>
                    Start Your Journey
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button onClick={() => open("call")} className={btnDarkGhost}>
                    Schedule A Free Call
                  </button>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
                  {MINDCO_STATS.map((s) => (
                    <div key={s.l} className="bg-ink/95 p-5 transition-colors hover:bg-obsidian">
                      <p className="font-display text-[30px] font-black leading-none tracking-[-0.04em] text-foil">
                        <Counter to={s.n} suffix={s.suffix} />
                      </p>
                      <p className="mt-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">{s.l}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </Section>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────── 04 · CAMPUS INFO */
function Campus() {
  const { open } = useApp();
  return (
    <Section index="04" label="Campus & timing" id="campus" className="py-20 sm:py-28">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl font-display text-[clamp(2rem,4vw,3.2rem)] font-black leading-[1] tracking-[-0.04em] text-slate-900">
            Education That <span className="grad-violet">Feels Inspiring.</span>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-slate-600">
            Open days every Saturday. Walk the labs, meet a mentor, sit through a live class before you decide.
          </p>
        </div>
      </Reveal>

      <Reveal delay={90}>
        <div className="relative mt-10 overflow-hidden rounded-[32px] border border-white/70">
          <img
            src="images/campus.jpg"
            alt="Student walking through the ARCH campus courtyard at dusk"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-indigo-950/75 to-indigo-900/30" />
          <div className="relative flex min-h-[360px] flex-col justify-center gap-5 p-7 sm:min-h-[440px] sm:p-12 lg:max-w-[62%]">
            <Pill tone="gold">Now enrolling · 2026–27</Pill>
            <h3 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-black leading-[1] tracking-[-0.035em] text-white">
              Join ARCH and study where the rankers study.
            </h3>
            <p className="max-w-lg text-[15.5px] leading-relaxed text-slate-300">
              41 Cathedral Road, Bengaluru · mentoring rooms, a 3D anatomy lab, a 200-seat simulation hall and a library
              that stays open until 10 PM.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => open("enroll")} className={btnDark}>
                Join ARCH
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link to="/contact" className={btnDarkGhost}>
                <CalendarDays className="h-4 w-4" />
                Book a campus walkthrough
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Reveal delay={60}>
          <div className="glass group h-full rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <h3 className="font-display text-xl font-black tracking-[-0.02em] text-slate-900">Visit Campus</h3>
            </div>
            <dl className="mt-5 space-y-3.5 text-sm">
              {[
                { i: MapPin, k: "Location", v: "41 Cathedral Road, Bengaluru 560086" },
                { i: Phone, k: "Phone", v: HQ.admissions, href: `tel:${HQ.admissions.replace(/\s/g, "")}` },
                { i: Mail, k: "Email", v: HQ.email, href: `mailto:${HQ.email}` },
              ].map((r) => (
                <div key={r.k} className="flex items-start gap-3 border-b border-slate-900/8 pb-3.5 last:border-0 last:pb-0">
                  <r.i className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{r.k}</dt>
                    <dd className="mt-0.5 font-semibold text-slate-700">
                      {r.href ? (
                        <a href={r.href} className="tnum transition hover:text-indigo-700">
                          {r.v}
                        </a>
                      ) : (
                        r.v
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="glass group h-full rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-400 group-hover:text-ink">
                <Clock className="h-4.5 w-4.5" />
              </span>
              <h3 className="font-display text-xl font-black tracking-[-0.02em] text-slate-900">Class Timings</h3>
            </div>
            <ul className="mt-5 space-y-3.5 text-sm">
              {[
                { d: "Monday – Friday", t: "6:00 AM – 8:00 PM", n: "Concept classes + doubt clinics" },
                { d: "Saturday", t: "9:00 AM – 5:00 PM", n: "Mentor 1:1s and workshops" },
                { d: "Sunday", t: "Full Mock Day", n: "All-India simulation, 8 AM sharp" },
              ].map((r) => (
                <li key={r.d} className="flex items-start justify-between gap-4 border-b border-slate-900/8 pb-3.5 last:border-0 last:pb-0">
                  <div>
                    <p className="font-semibold text-slate-700">{r.d}</p>
                    <p className="mt-0.5 text-[13px] text-slate-500">{r.n}</p>
                  </div>
                  <span className="tnum shrink-0 rounded-full border border-slate-900/10 bg-white/70 px-3 py-1 text-[11.5px] font-bold text-slate-700">
                    {r.t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={200}>
        <div className="mt-14 flex flex-col items-center gap-5 rounded-[32px] border border-slate-900/10 bg-gradient-to-br from-white to-indigo-50/60 px-6 py-12 text-center">
          <Users className="h-6 w-6 text-indigo-500" />
          <h3 className="max-w-2xl font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-black leading-[1.05] tracking-[-0.035em] text-slate-900">
            Your rank is a system, not a surprise.
          </h3>
          <p className="max-w-lg text-[15.5px] leading-relaxed text-slate-600">
            Take the 3-minute diagnostic and get your scholarship percentage, recommended batch and named faculty advisor.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <LinkBtn to="/assessment">
              Take the Diagnostic Quiz
              <ArrowRight className="h-4 w-4" />
            </LinkBtn>
            <button onClick={() => open("call")} className={btnGhost}>
              Book Free Call
            </button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <NextGen />
      <Programs />
      <Mindco />
      <Campus />
    </>
  );
}
