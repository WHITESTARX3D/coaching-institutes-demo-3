import { useMemo, useState } from "react";
import { Search, Download, ArrowRight, SlidersHorizontal, X } from "lucide-react";
import PageHero from "../components/PageHero";
import { Reveal, Pill, btnPrimary, btnGhost } from "../components/ui";
import { COURSES, TRACKS, type Track } from "../lib/data";
import { useApp } from "../lib/store";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function Courses() {
  const { open, toast } = useApp();
  const [track, setTrack] = useState<"All" | Track>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return COURSES.filter((c) => {
      const okTrack = track === "All" || c.track === track;
      const okQuery =
        !query ||
        [c.title, c.exam, c.blurb, c.track, ...c.syllabus, ...c.highlights].join(" ").toLowerCase().includes(query);
      return okTrack && okQuery;
    });
  }, [track, q]);

  return (
    <>
      <PageHero
        index="02"
        label="Programmes"
        eyebrow="Courses & Programmes"
        title={
          <>
            Eight programmes. <span className="grad-violet">One honest system.</span>
          </>
        }
        lead="Filter by track, search any topic or exam name, and see the real fee — yearly and on EMI — before you speak to anyone."
      >
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
          <span className="tnum font-display text-2xl font-black text-slate-900">{list.length}</span>
          <span className="max-w-[110px] text-[11px] font-bold uppercase leading-tight tracking-[0.14em] text-slate-500">
            of {COURSES.length} programmes shown
          </span>
        </div>
      </PageHero>

      <section className="relative pb-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          {/* Controls */}
          <Reveal className="sticky top-28 z-30">
            <div className="rounded-3xl border border-white/80 bg-white/80 p-3 shadow-[0_28px_60px_-45px_rgba(30,27,75,0.6)] backdrop-blur-2xl sm:p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter programmes">
                  {TRACKS.map((t) => {
                    const active = track === t.key;
                    return (
                      <button
                        key={t.key}
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTrack(t.key)}
                        className={`rounded-full px-4 py-2.5 text-[12.5px] font-bold tracking-wide transition-all duration-300 ${
                          active
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_16px_34px_-18px_rgba(99,102,241,1)]"
                            : "border border-slate-900/10 bg-white/70 text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative min-w-0 lg:w-72">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search: organic chemistry, NTSE, EMI…"
                    aria-label="Search programmes"
                    className="w-full rounded-full border border-slate-900/10 bg-white/80 py-3 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10"
                  />
                  {q && (
                    <button
                      onClick={() => setQ("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Results */}
          {list.length === 0 ? (
            <Reveal>
              <div className="mt-12 flex flex-col items-center rounded-[28px] border border-dashed border-slate-900/15 bg-white/60 px-6 py-20 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-500">
                  <SlidersHorizontal className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-black tracking-[-0.03em] text-slate-900">
                  No programme matches “{q || track}”
                </h2>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-slate-600">
                  Try a broader term — or tell us what you are preparing for and we will map it to a batch.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      setQ("");
                      setTrack("All");
                    }}
                    className={btnGhost}
                  >
                    Reset filters
                  </button>
                  <button onClick={() => open("call")} className={btnPrimary}>
                    Ask an advisor
                  </button>
                </div>
              </div>
            </Reveal>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {list.map((c, i) => {
                const seats = c.seats.match(/(\d+)\s+of\s+(\d+)/);
                const pct = seats ? Math.round((Number(seats[1]) / Number(seats[2])) * 100) : 60;
                return (
                  <Reveal key={c.id} delay={(i % 3) * 90}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/80 bg-white/78 p-6 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-indigo-200/70 hover:shadow-[0_46px_84px_-48px_rgba(99,102,241,0.95)]">
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                            c.track === "Mindco"
                              ? "bg-amber-100 text-amber-800"
                              : c.track === "NEET"
                                ? "bg-purple-100 text-purple-700"
                                : c.track === "Foundation"
                                  ? "bg-sky-100 text-sky-700"
                                  : "bg-indigo-100 text-indigo-700"
                          }`}
                        >
                          {c.track}
                        </span>
                        <span className="eyebrow text-slate-500">{c.exam}</span>
                      </div>

                      <h2 className="mt-5 font-display text-[23px] font-black leading-[1.12] tracking-[-0.03em] text-slate-900">
                        {c.title}
                      </h2>
                      <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-600">{c.blurb}</p>

                      <ul className="mt-4 space-y-2">
                        {c.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-[13.5px] text-slate-600">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {c.syllabus.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-slate-900/10 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-slate-500"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* seats */}
                      <div className="mt-5">
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                          <span>{c.duration}</span>
                          <span className="text-indigo-600">{c.seats}</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-900/8">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-1000"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      {/* fee */}
                      <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Yearly fee</p>
                            <p className="tnum mt-1 font-display text-2xl font-black leading-none">{inr(c.feeYear)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-foil">Monthly EMI</p>
                            <p className="tnum mt-1 font-display text-xl font-black leading-none text-foil">
                              {inr(c.feeEmi)}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 border-t border-white/10 pt-3 text-[11.5px] text-slate-400">
                          Includes study material, 42 mocks &amp; mentor access · scholarship applied at checkout
                        </p>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => open("enroll", c.title)}
                          className={`${btnPrimary} flex-1 px-4! py-3!`}
                        >
                          Enroll
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => open("syllabus", `${c.title} · syllabus`)}
                          aria-label={`Download syllabus for ${c.title}`}
                          className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border border-slate-900/12 bg-white/80 text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* compare strip */}
          <Reveal>
            <div className="glass mt-12 flex flex-col items-start gap-5 rounded-3xl px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Pill tone="dark">Not sure which track?</Pill>
                <p className="mt-3 max-w-lg font-display text-xl font-black leading-snug tracking-[-0.02em] text-slate-900">
                  The 3-minute diagnostic picks the batch, the scholarship and the faculty advisor for you.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => toast("Comparison saved", "We will email you a side-by-side fee and batch sheet.", "info")} className={btnGhost}>
                  Compare fees
                </button>
                <button onClick={() => open("call")} className={btnPrimary}>
                  Talk to admissions
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
