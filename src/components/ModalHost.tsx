import { useEffect } from "react";
import { X, Sparkles, CalendarCheck, FileText, CheckCircle2 } from "lucide-react";
import { useApp, type ModalKind } from "../lib/store";
import { inputCls, btnPrimary } from "./ui";
import { COURSES } from "../lib/data";

const COPY: Record<ModalKind, { eyebrow: string; title: string; cta: string; icon: typeof Sparkles }> = {
  enroll: { eyebrow: "Admissions 2026–27", title: "Reserve your seat", cta: "Confirm Enrolment", icon: Sparkles },
  call: { eyebrow: "No cost, no obligation", title: "Book a free strategy call", cta: "Request My Call", icon: CalendarCheck },
  syllabus: { eyebrow: "Download", title: "Get the full syllabus", cta: "Email Me The PDF", icon: FileText },
};

export default function ModalHost() {
  const { modal, close, toast } = useApp();

  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [modal]);

  if (!modal) return null;
  const meta = COPY[modal.kind];

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    close();
    if (modal.kind === "enroll")
      toast("Enrolment request received", `Thanks ${name || "there"} — an advisor will confirm your batch within 24 hours.`);
    else if (modal.kind === "call")
      toast("Call scheduled", `A mentor will call you ${String(data.get("slot") || "at your chosen slot")}.`, "info");
    else toast("Syllabus on its way", "Check your inbox — the PDF arrives in under a minute.", "gold");
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto bg-ink/55 p-3 backdrop-blur-md sm:items-center sm:p-6">
      <button className="fixed inset-0 -z-10 cursor-default" aria-label="Close dialog" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meta.title}
          className="toast-in relative my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-[0_60px_120px_-50px_rgba(15,23,42,0.75)] backdrop-blur-2xl"
      >
        <div className="orb -right-16 -top-16 h-52 w-52 bg-violet-500/25" />
        <div className="relative p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="eyebrow text-indigo-600">{meta.eyebrow}</div>
              <h2 className="mt-2 font-display text-3xl font-black leading-[1.05] tracking-[-0.03em] text-slate-900">
                {modal.payload ? modal.payload : meta.title}
              </h2>
            </div>
            <button
              onClick={close}
              aria-label="Close"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-white text-slate-500 transition hover:border-slate-900/25 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="hairline my-5" />

          <form onSubmit={submit} className="grid gap-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Full name</span>
                <input name="name" required placeholder="Aarav Menon" className={inputCls} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Phone</span>
                <input name="phone" required type="tel" placeholder="+91 98450 22114" className={`${inputCls} tnum`} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Email</span>
              <input name="email" required type="email" placeholder="you@institute.edu" className={inputCls} />
            </label>

            {modal.kind === "enroll" && (
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Programme</span>
                <select name="program" className={inputCls} defaultValue={modal.payload || COURSES[0].title}>
                  {COURSES.map((c) => (
                    <option key={c.id}>{c.title}</option>
                  ))}
                </select>
              </label>
            )}

            {modal.kind === "call" && (
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Preferred slot</span>
                <select name="slot" className={inputCls} defaultValue="tomorrow morning (9–11 AM)">
                  <option>today evening (5–7 PM)</option>
                  <option>tomorrow morning (9–11 AM)</option>
                  <option>tomorrow afternoon (2–4 PM)</option>
                  <option>this weekend</option>
                </select>
              </label>
            )}

            {modal.kind === "syllabus" && (
              <p className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-[13px] leading-relaxed text-indigo-900">
                You will receive the complete chapter map, test calendar and fee schedule as a single PDF.
              </p>
            )}

            <label className="flex items-start gap-2.5 pt-1 text-[12px] leading-relaxed text-slate-500">
              <input type="checkbox" defaultChecked className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-indigo-600" />
              Keep me informed about new batches, scholarship windows and mock-test results.
            </label>

            <button type="submit" className={`${btnPrimary} mt-1 w-full`}>
              <meta.icon className="h-4 w-4" />
              {meta.cta}
            </button>
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Average response time · 42 minutes
            </p>
          </form>
        </div>

        <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 sm:px-8">
          <CheckCircle2 className="h-3.5 w-3.5" />
          10,412 students enrolled this year
        </div>
      </div>
    </div>
  );
}
