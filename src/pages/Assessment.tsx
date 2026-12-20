import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles, RotateCcw, GraduationCap, UserCheck, Percent } from "lucide-react";
import PageHero from "../components/PageHero";
import { Reveal, Pill, btnPrimary, btnGhost } from "../components/ui";
import { MENTORS } from "../lib/data";
import { useApp } from "../lib/store";

type Answers = { exam: string; klass: string; habit: string; weak: string[]; name: string };

const EXAMS = [
  { k: "JEE", t: "JEE Main / Advanced", d: "Engineering entrance", base: 25 },
  { k: "NEET", t: "NEET UG", d: "Medical entrance", base: 25 },
  { k: "Foundation", t: "Foundation · 8–10", d: "Olympiad & NTSE", base: 30 },
  { k: "Board", t: "Board Exams", d: "CBSE / ICSE 10–12", base: 20 },
  { k: "Mindco", t: "Mindco Executive", d: "Career & leadership", base: 15 },
];

const CLASSES = ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "Dropper"];
const HABITS = [
  { k: "u2", t: "Under 2 hrs", d: "Occasional, mostly before tests", bonus: 0 },
  { k: "2-4", t: "2–4 hrs", d: "A little every day", bonus: 5 },
  { k: "4-6", t: "4–6 hrs", d: "Consistent weekday routine", bonus: 10 },
  { k: "6+", t: "6 hrs +", d: "Full-time aspirant schedule", bonus: 15 },
];
const SUBJECTS = ["Physics", "Chemistry", "Mathematics", "Biology", "Reasoning", "English"];

const ADVISOR: Record<string, string> = {
  JEE: "Dr. Ananya Rao",
  NEET: "Dr. Kavya Iyer",
  Foundation: "Sneha Bhattacharya",
  Board: "Aditya Nair",
  Mindco: "Prof. Daniel Osei",
};

const BATCH: Record<string, string> = {
  JEE: "JEE Advanced · Elite Batch (Class XI–XII)",
  NEET: "NEET · Genesis Medical (2-year integrated)",
  Foundation: "Foundation 8–10 · Weekend Olympiad Track",
  Board: "Board Intensive · Concept-First Track",
  Mindco: "Mindco · Career Clarity Intensive (6 weeks)",
};

function OptionCard({
  active,
  onClick,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 ${
        active
          ? "border-indigo-400 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-[0_28px_56px_-34px_rgba(99,102,241,0.95)]"
          : "border-slate-900/10 bg-white/75 hover:border-indigo-300 hover:bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`text-[15px] font-bold ${active ? "text-indigo-700" : "text-slate-800"}`}>{title}</span>
        <span
          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
            active ? "border-indigo-500 bg-indigo-500" : "border-slate-300"
          }`}
        >
          {active && (
            <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </span>
      </div>
      <p className="mt-1 text-[13px] text-slate-500">{desc}</p>
    </button>
  );
}

export default function Assessment() {
  const { open, toast } = useApp();
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>({ exam: "", klass: "", habit: "", weak: [], name: "" });

  const result = useMemo(() => {
    const examMeta = EXAMS.find((e) => e.k === a.exam);
    const habit = HABITS.find((h) => h.k === a.habit);
    const early = ["Class 8", "Class 9", "Class 10"].includes(a.klass) ? 10 : a.klass === "Dropper" ? 5 : 0;
    const scholarship = Math.max(10, Math.min(60, (examMeta?.base ?? 20) + (habit?.bonus ?? 0) + early - a.weak.length * 2));
    const advisor = MENTORS.find((m) => m.name === ADVISOR[a.exam]) ?? MENTORS[0];
    return { scholarship, advisor, batch: BATCH[a.exam] ?? "Foundation 8–10 · Weekend Olympiad Track" };
  }, [a]);

  const toggleWeak = (s: string) =>
    setA((p) => ({ ...p, weak: p.weak.includes(s) ? p.weak.filter((x) => x !== s) : [...p.weak, s] }));

  const canNext = step === 1 ? !!a.exam : step === 2 ? !!a.klass && !!a.habit : true;

  const claim = () => {
    toast("Scholarship claimed", `${result.scholarship}% locked for ${a.name || "your profile"} · advisor ${result.advisor.name}`, "gold");
    open("enroll", `${result.batch}`);
  };

  return (
    <>
      <PageHero
        index="05"
        label="Diagnostic"
        eyebrow="Scholarship & Diagnostic Quiz"
        title={
          <>
            Three questions. <span className="grad-violet">One honest answer.</span>
          </>
        }
        lead="Tell us what you are preparing for and how you actually study. We will calculate your scholarship, name your batch and assign a faculty advisor — instantly."
      >
        <div className="glass rounded-2xl px-5 py-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">Scholarships up to</p>
          <p className="tnum mt-1 font-display text-4xl font-black leading-none text-indigo-600">60%</p>
        </div>
      </PageHero>

      <section className="relative pb-24">
        <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[30px] border border-white/80 bg-white/82 shadow-[0_60px_120px_-70px_rgba(30,27,75,0.75)] backdrop-blur-2xl">
              {/* progress */}
              <div className="border-b border-slate-900/8 bg-gradient-to-r from-indigo-50/90 to-purple-50/70 px-6 py-5 sm:px-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          s <= step ? "w-14 bg-gradient-to-r from-indigo-500 to-purple-600" : "w-8 bg-slate-900/12"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="tnum eyebrow text-slate-500">Step {step} / 3</span>
                </div>
                <p className="mt-3 font-display text-lg font-black tracking-[-0.02em] text-slate-900">
                  {step === 1 && "Which target are you aiming at?"}
                  {step === 2 && "Where are you today, honestly?"}
                  {step === 3 && "Where does it hurt — and who are you?"}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                {step === 1 && (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {EXAMS.map((e) => (
                      <OptionCard
                        key={e.k}
                        active={a.exam === e.k}
                        onClick={() => setA((p) => ({ ...p, exam: e.k }))}
                        title={e.t}
                        desc={e.d}
                      />
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                      <p className="eyebrow mb-3 text-slate-500">Current class</p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {CLASSES.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setA((p) => ({ ...p, klass: c }))}
                            aria-pressed={a.klass === c}
                            className={`rounded-xl border px-3 py-3.5 text-[13.5px] font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                              a.klass === c
                                ? "border-indigo-400 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_20px_40px_-22px_rgba(99,102,241,1)]"
                                : "border-slate-900/10 bg-white/75 text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="eyebrow mb-3 text-slate-500">Daily study habit</p>
                      <div className="grid gap-3">
                        {HABITS.map((h) => (
                          <OptionCard
                            key={h.k}
                            active={a.habit === h.k}
                            onClick={() => setA((p) => ({ ...p, habit: h.k }))}
                            title={h.t}
                            desc={h.d}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                      <p className="eyebrow mb-3 text-slate-500">Weak subject areas · select all that apply</p>
                      <div className="flex flex-wrap gap-2.5">
                        {SUBJECTS.map((s) => {
                          const on = a.weak.includes(s);
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => toggleWeak(s)}
                              aria-pressed={on}
                              className={`rounded-full border px-4 py-2.5 text-[13px] font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                                on
                                  ? "border-indigo-400 bg-indigo-50 text-indigo-700"
                                  : "border-slate-900/10 bg-white/75 text-slate-600 hover:border-indigo-300"
                              }`}
                            >
                              {s}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500">
                        Pick none if you feel steady — we will still route you to the right diagnostic mock.
                      </p>
                      <label className="mt-6 block">
                        <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                          Your name (for the advisor card)
                        </span>
                        <input
                          value={a.name}
                          onChange={(e) => setA((p) => ({ ...p, name: e.target.value }))}
                          placeholder="Aarav Menon"
                          className="w-full rounded-xl border border-slate-900/10 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10"
                        />
                      </label>
                    </div>

                    {/* Live preview */}
                    <div className="grain relative overflow-hidden rounded-[24px] bg-ink p-6 text-white">
                      <div className="orb -right-12 -top-12 h-40 w-40 bg-indigo-600/45" />
                      <div className="relative">
                        <Pill tone="gold">Live preview</Pill>
                        <p className="mt-4 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-slate-400">
                          Estimated scholarship
                        </p>
                        <p className="tnum font-display text-[64px] font-black leading-none tracking-[-0.05em] text-foil">
                          {result.scholarship}%
                        </p>
                        <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-[13.5px]">
                          <p className="text-slate-300">
                            <span className="text-slate-500">Batch · </span>
                            {result.batch}
                          </p>
                          <p className="text-slate-300">
                            <span className="text-slate-500">Advisor · </span>
                            {result.advisor.name}
                          </p>
                          <p className="text-slate-300">
                            <span className="text-slate-500">Focus · </span>
                            {a.weak.length ? a.weak.join(", ") : "Full-syllabus diagnostic"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* nav */}
              <div className="flex items-center justify-between gap-4 border-t border-slate-900/8 bg-white/70 px-6 py-5 sm:px-8">
                <button
                  type="button"
                  onClick={() => (step === 1 ? (window.location.hash = "#/") : setStep((s) => s - 1))}
                  className="inline-flex items-center gap-2 text-[13px] font-bold text-slate-500 transition hover:text-slate-900"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {step === 1 ? "Exit" : "Back"}
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setStep((s) => s + 1)}
                    className={`${btnPrimary} disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button type="button" onClick={claim} className={btnPrimary}>
                    <Sparkles className="h-4 w-4" />
                    Claim {result.scholarship}% Scholarship
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* Result state */}
          {step === 3 && a.exam && (
            <Reveal delay={120}>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {[
                  { i: Percent, l: "Tuition scholarship", v: `${result.scholarship}% off`, d: "Applied to the first year at enrolment" },
                  { i: GraduationCap, l: "Recommended batch", v: result.batch.split("·")[0].trim(), d: result.batch },
                  { i: UserCheck, l: "Faculty advisor", v: result.advisor.name, d: result.advisor.degrees },
                ].map((c) => (
                  <div
                    key={c.l}
                    className="glass rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_44px_80px_-46px_rgba(99,102,241,0.9)]"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                      <c.i className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-500">{c.l}</p>
                    <p className="mt-1.5 font-display text-xl font-black leading-tight tracking-[-0.02em] text-slate-900">
                      {c.v}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{c.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setA({ exam: "", klass: "", habit: "", weak: [], name: "" });
                  toast("Diagnostic reset", "Start again with a clean slate.", "info");
                }}
                className={`${btnGhost} py-3!`}
              >
                <RotateCcw className="h-4 w-4" />
                Retake the diagnostic
              </button>
              <p className="text-[13px] text-slate-500">
                No email required to see your result · average completion time 2m 41s
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
