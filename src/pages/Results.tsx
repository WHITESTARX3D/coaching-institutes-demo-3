import { useState } from "react";
import { BadgeCheck, ArrowRight, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import { Reveal, Pill, Counter, btnGhost, LinkBtn } from "../components/ui";
import { RESULTS } from "../lib/data";
import { useApp } from "../lib/store";

const YEARS = Object.keys(RESULTS);

export default function Results() {
  const [year, setYear] = useState(YEARS[0]);
  const { open, toast } = useApp();
  const list = RESULTS[year];

  return (
    <>
      <PageHero
        index="04"
        label="Hall of fame"
        eyebrow="Verified Results"
        title={
          <>
            Ranks we can <span className="grad-violet">show the working for.</span>
          </>
        }
        lead="Every ranker below is verified against the official scorecard by our assessment cell — roll number, session and marks, on file."
      >
        <div className="grid grid-cols-3 gap-5 sm:gap-8">
          {[
            { n: 42, s: "", l: "AIR under 500" },
            { n: 96, s: "%", l: "Qualify rate" },
            { n: 8, s: "", l: "AIR 1s since '19" },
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

      <section className="relative pb-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          {/* Year switcher */}
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex rounded-full border border-slate-900/10 bg-white/75 p-1.5 backdrop-blur-xl">
                {YEARS.map((y) => (
                  <button
                    key={y}
                    onClick={() => setYear(y)}
                    aria-pressed={year === y}
                    className={`tnum rounded-full px-5 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                      year === y
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_16px_34px_-18px_rgba(99,102,241,1)]"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                <BadgeCheck className="h-4 w-4" />
                {list.length} rankers verified · {year}
              </div>
            </div>
          </Reveal>

          {/* Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {list.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/80 bg-white/80 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-indigo-200/70 hover:shadow-[0_48px_88px_-50px_rgba(99,102,241,0.95)]">
                  <div className="relative h-52 overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50">
                    <img
                      src={r.photo}
                      alt={r.name}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.4s] group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-ink/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      <BadgeCheck className="h-3.5 w-3.5 text-foil" />
                      Verified
                    </span>
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-[34px] font-black leading-none tracking-[-0.04em] text-white">
                          {r.rank}
                        </p>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-foil">{r.rankLabel}</p>
                      </div>
                      <span className="rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-slate-900">
                        {r.exam}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-[22px] font-black tracking-[-0.03em] text-slate-900">{r.name}</h2>
                    <p className="mt-1 text-[13.5px] font-semibold text-indigo-600">{r.college}</p>
                    <p className="mt-1 text-[12.5px] text-slate-500">{r.batch}</p>

                    <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-900/8 bg-slate-900/8">
                      {r.score.map((s) => (
                        <div key={s.label} className="bg-white/95 px-3.5 py-3">
                          <dt className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-400">{s.label}</dt>
                          <dd className="tnum mt-1 font-display text-[15px] font-black tracking-[-0.02em] text-slate-900">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto flex gap-2 pt-5">
                      <button
                        onClick={() => toast(`${r.name} · ${r.rank}`, "Scorecard PDF sent — verified by the assessment cell.", "info")}
                        className="flex-1 rounded-full border border-slate-900/12 bg-white/80 px-4 py-3 text-[12.5px] font-bold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        View scorecard
                      </button>
                      <button
                        onClick={() => open("call", `Mentor call · how ${r.name} trained`)}
                        aria-label={`Book a call to learn how ${r.name} trained`}
                        className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_16px_34px_-18px_rgba(99,102,241,1)] transition hover:-translate-y-0.5"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Ledger */}
          <Reveal>
            <div className="mt-12 overflow-hidden rounded-[26px] border border-slate-900/10 bg-white/80 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4 border-b border-slate-900/8 px-6 py-4">
                <h2 className="font-display text-lg font-black tracking-[-0.02em] text-slate-900">
                  Results ledger · {year}
                </h2>
                <span className="hidden text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:block">
                  Source: official scorecards
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left">
                  <thead>
                    <tr className="border-b border-slate-900/8 text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      <th className="px-6 py-3">Rank</th>
                      <th className="px-6 py-3">Candidate</th>
                      <th className="px-6 py-3">Examination</th>
                      <th className="px-6 py-3">Destination</th>
                      <th className="px-6 py-3 text-right">Batch</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((r) => (
                      <tr key={r.id} className="border-b border-slate-900/6 transition-colors last:border-0 hover:bg-indigo-50/60">
                        <td className="tnum px-6 py-4 font-display text-[15px] font-black text-indigo-700">{r.rank}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-800">{r.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{r.exam}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{r.college}</td>
                        <td className="px-6 py-4 text-right text-[12.5px] text-slate-500">{r.batch}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Verification + CTA */}
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className="glass flex h-full flex-col justify-between gap-6 rounded-[26px] p-7">
                <div>
                  <Pill tone="dark">
                    <ShieldCheck className="h-3 w-3" /> Verification policy
                  </Pill>
                  <p className="mt-4 font-display text-xl font-black leading-snug tracking-[-0.02em] text-slate-900">
                    We publish only what we can prove. Scorecards, roll numbers and dates are held on file; anonymised on
                    request.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-slate-900/10 pt-5">
                  {[
                    { n: 1420, s: "+", l: "Scorecards on file" },
                    { n: 42800, s: "", l: "Alumni network" },
                    { n: 100, s: "%", l: "Audited yearly" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-display text-xl font-black tracking-[-0.03em] text-slate-900">
                        <Counter to={s.n} suffix={s.s} />
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="grain relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-ink p-7 text-white">
                <div className="orb -right-16 -top-16 h-48 w-48 bg-indigo-600/40" />
                <div className="relative">
                  <Pill tone="gold">Your turn</Pill>
                  <h2 className="mt-4 font-display text-[26px] font-black leading-tight tracking-[-0.03em] text-white">
                    Find out what scholarship you qualify for.
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-400">
                    Three questions, an instant result: your scholarship percentage, recommended batch and named faculty
                    advisor.
                  </p>
                </div>
                <div className="relative mt-6 flex flex-wrap gap-3">
                  <LinkBtn to="/assessment">
                    Start the diagnostic
                    <ArrowRight className="h-4 w-4" />
                  </LinkBtn>
                  <button onClick={() => open("enroll")} className={btnGhost}>
                    Enroll Now
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
