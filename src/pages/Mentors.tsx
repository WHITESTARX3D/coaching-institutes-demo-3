import { ArrowRight, CalendarCheck, Quote, Award, BookOpen } from "lucide-react";
import PageHero from "../components/PageHero";
import { Reveal, Pill, btnPrimary, btnDark, btnDarkGhost, Counter } from "../components/ui";
import { MENTORS, type Mentor } from "../lib/data";
import { useApp } from "../lib/store";

const featured = MENTORS.filter((m) => m.featured);
const register = MENTORS.filter((m) => !m.featured);

const CHARTER = [
  { n: "01", t: "No dictation", d: "Nothing is copied off a board. Every session starts from a problem the student cannot yet solve." },
  { n: "02", t: "One named mentor", d: "Each student has a faculty advisor who owns their plan, their doubts and their parents' calls." },
  { n: "03", t: "Diagnose first", d: "Weekly diagnostics expose weak chapters early — the test tells the truth before the exam does." },
  { n: "04", t: "Rest is scheduled", d: "Sleep, sport and one full day off are written into the plan. Burnout is treated as a curriculum failure." },
];

function MentorCard({ m }: { m: Mentor }) {
  const { open } = useApp();
  return (
    <article className="group flex h-full flex-col rounded-[26px] border border-white/80 bg-white/78 p-6 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-indigo-200/70 hover:shadow-[0_46px_84px_-48px_rgba(99,102,241,0.95)]">
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-600 font-display text-lg font-black text-white shadow-[0_18px_34px_-20px_rgba(99,102,241,1)]">
          {m.initials}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-[19px] font-black tracking-[-0.02em] text-slate-900">{m.name}</h3>
          <p className="truncate text-[13px] font-semibold text-indigo-600">{m.role}</p>
        </div>
      </div>

      <p className="mt-4 text-[13.5px] font-semibold text-slate-700">{m.degrees}</p>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{m.note}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {m.tags.map((t) => (
          <span key={t} className="rounded-full border border-slate-900/10 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-900/8 pt-4">
        <span className="tnum text-[12px] font-bold uppercase tracking-[0.12em] text-slate-500">
          {m.years} yrs · {m.degrees.split("·")[0].trim()}
        </span>
        <button
          onClick={() => open("call", `1:1 strategy session with ${m.name}`)}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/12 bg-white/80 px-3.5 py-2 text-[12px] font-bold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          Book 1:1
        </button>
      </div>
    </article>
  );
}

export default function Mentors() {
  const { open, toast } = useApp();

  return (
    <>
      <PageHero
        index="03"
        label="Faculty register"
        eyebrow="Mentors & Faculty"
        title={
          <>
            Taught by people who have <span className="grad-violet">actually done it.</span>
          </>
        }
        lead="Ex-IITians, AIIMS doctors and INSEAD alumni — 120 faculty in total, an average of 13 years in the classroom, and a student-to-mentor ratio of 11:1."
      >
        <div className="grid grid-cols-3 gap-5 sm:gap-8">
          {[
            { n: 120, s: "+", l: "Faculty" },
            { n: 11, s: ":1", l: "Ratio" },
            { n: 13, s: " yrs", l: "Avg. exp." },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-[28px] font-black leading-none tracking-[-0.03em] text-slate-900">
                <Counter to={s.n} suffix={s.s} />
              </p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{s.l}</p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Featured */}
      <section className="relative pb-8">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <Pill>
                <Award className="h-3 w-3" /> Lead mentors
              </Pill>
              <span className="h-px flex-1 bg-gradient-to-r from-indigo-300/70 to-transparent" />
            </div>
          </Reveal>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {featured.map((m, i) => (
              <Reveal key={m.id} delay={i * 110}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-white/80 bg-white/80 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_50px_90px_-52px_rgba(99,102,241,0.95)]">
                  <div className="grid sm:grid-cols-[190px_minmax(0,1fr)]">
                    <div className="relative min-h-[240px] overflow-hidden">
                      <img
                        src={m.photo}
                        alt={m.name}
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.4s] group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent mix-blend-multiply" />
                      <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-ink/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        {m.years} years
                      </span>
                    </div>

                    <div className="flex flex-col p-6">
                      <Quote className="h-5 w-5 text-indigo-300" />
                      <p className="mt-3 flex-1 font-display text-[17px] font-semibold italic leading-snug tracking-[-0.01em] text-slate-800">
                        “{m.note}”
                      </p>
                      <h3 className="mt-4 font-display text-[22px] font-black tracking-[-0.03em] text-slate-900">{m.name}</h3>
                      <p className="text-[13px] font-semibold text-indigo-600">{m.role}</p>
                      <p className="mt-1.5 text-[13px] text-slate-500">{m.degrees}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {m.tags.map((t) => (
                          <span key={t} className="rounded-full bg-indigo-50/90 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                            {t}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => open("call", `1:1 strategy session with ${m.name}`)}
                        className={`${btnPrimary} mt-5 py-3!`}
                      >
                        Book 1:1 Strategy Session
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Register */}
      <section className="relative py-12">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <Pill tone="dark">
                <BookOpen className="h-3 w-3" /> The register · {register.length} more
              </Pill>
              <span className="h-px flex-1 bg-gradient-to-r from-slate-300/70 to-transparent" />
            </div>
          </Reveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {register.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 90}>
                <MentorCard m={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* No-rote-learning charter */}
      <section className="grain relative overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div className="orb -right-24 -top-20 h-96 w-96 bg-indigo-600/30" />
        <div className="orb -left-24 bottom-0 h-80 w-80 bg-amber-400/12" />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Reveal>
                <Pill tone="gold">The charter</Pill>
                <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-black leading-[0.94] tracking-[-0.045em] text-white">
                  No-Rote-<span className="bg-gradient-to-r from-foil to-amber-200 bg-clip-text text-transparent">Learning.</span>
                </h2>
                <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate-400">
                  We signed it in 2001 and we have broken it zero times. If a student can memorise it but cannot use it,
                  we have not taught it yet.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button onClick={() => open("call")} className={btnDark}>
                    Meet a mentor
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => toast("Charter downloaded", "The full teaching charter is on its way to your inbox.", "gold")}
                    className={btnDarkGhost}
                  >
                    Read the full charter
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-0">
              {CHARTER.map((c, i) => (
                <Reveal key={c.n} delay={i * 90}>
                  <div className="h-full bg-ink/95 p-6 transition-colors duration-300 hover:bg-obsidian">
                    <span className="eyebrow tnum text-foil">{c.n}</span>
                    <h3 className="mt-3 font-display text-xl font-black tracking-[-0.02em] text-white">{c.t}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-400">{c.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
