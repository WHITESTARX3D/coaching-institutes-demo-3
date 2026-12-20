import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CalendarCheck, Building2, ArrowRight, Globe } from "lucide-react";
import PageHero from "../components/PageHero";
import { Reveal, Pill, btnPrimary, btnGhost, Counter, inputCls } from "../components/ui";
import { BRANCHES, HQ } from "../lib/data";
import { useApp } from "../lib/store";

const SLOTS = ["10:00", "11:30", "14:00", "16:30", "18:00"];

const DIRECTORY = [
  { k: "Admissions", v: HQ.admissions, n: "Mon–Sat · 8 AM – 8 PM" },
  { k: "Scholarship desk", v: HQ.helpline, n: "Mon–Fri · 10 AM – 6 PM" },
  { k: "Parent helpline", v: "+91 80 4555 0199", n: "All days · 7 AM – 9 PM" },
  { k: "Careers", v: "faculty@archinstitute.edu", n: "We reply within 3 days" },
];

export default function Contact() {
  const { open, toast } = useApp();
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(SLOTS[1]);
  const [branch, setBranch] = useState(BRANCHES[0].city);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("name") || "there";
    toast(
      `Walkthrough booked, ${name}`,
      `${branch} campus · ${date || "date to confirm"} at ${slot}. A host will meet you at reception.`,
    );
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <PageHero
        index="06"
        label="Contact"
        eyebrow="Campus Visit Scheduler"
        title={
          <>
            Come and sit in on <span className="grad-violet">a real class.</span>
          </>
        }
        lead="Pick a campus, a date and a slot. We will put you in a live session with a mentor — no sales script, no pressure."
      >
        <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white">
            <Clock className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Reply time</p>
            <p className="tnum font-display text-xl font-black leading-none text-slate-900">42 min avg.</p>
          </div>
        </div>
      </PageHero>

      <section className="relative pb-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            {/* Booking form */}
            <Reveal>
              <form onSubmit={submit} className="glass h-full rounded-[30px] p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    <CalendarCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-black tracking-[-0.02em] text-slate-900">
                      Book a campus walkthrough
                    </h2>
                    <p className="text-[13px] text-slate-500">45 minutes · labs, library, live class</p>
                  </div>
                </div>

                <div className="hairline my-6" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Full name</span>
                    <input name="name" required placeholder="Ishita Kulkarni" className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Phone</span>
                    <input name="phone" required type="tel" placeholder="+91 98450 22114" className={`${inputCls} tnum`} />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Email</span>
                  <input name="email" required type="email" placeholder="you@institute.edu" className={inputCls} />
                </label>

                {/* Branch */}
                <div className="mt-5">
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Campus</span>
                  <div className="flex flex-wrap gap-2">
                    {BRANCHES.map((b) => (
                      <button
                        key={b.city}
                        type="button"
                        onClick={() => setBranch(b.city)}
                        aria-pressed={branch === b.city}
                        className={`rounded-full border px-4 py-2.5 text-[12.5px] font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                          branch === b.city
                            ? "border-indigo-400 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_18px_36px_-20px_rgba(99,102,241,1)]"
                            : "border-slate-900/10 bg-white/75 text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
                        }`}
                      >
                        {b.city}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date + slot */}
                <div className="mt-5 grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)]">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Preferred date</span>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`${inputCls} tnum`}
                    />
                  </label>
                  <div>
                    <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Slot · {branch} local time</span>
                    <div className="flex flex-wrap gap-2">
                      {SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlot(s)}
                          aria-pressed={slot === s}
                          className={`tnum rounded-full border px-4 py-2.5 text-[12.5px] font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                            slot === s
                              ? "border-amber-400 bg-amber-300 text-ink shadow-[0_16px_32px_-18px_rgba(245,158,11,0.9)]"
                              : "border-slate-900/10 bg-white/75 text-slate-600 hover:border-amber-300"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="mt-5 block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    What should we cover? (optional)
                  </span>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="We are deciding between JEE Elite and the Sprint 90 batch…"
                    className={`${inputCls} resize-none`}
                  />
                </label>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="submit" className={btnPrimary}>
                    Confirm walkthrough
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => open("call")} className={btnGhost}>
                    Or book a phone call
                  </button>
                  <p className="text-[12px] text-slate-500">No spam. One confirmation, one reminder.</p>
                </div>
              </form>
            </Reveal>

            {/* HQ + directory */}
            <div className="grid gap-6">
              <Reveal delay={90}>
                <div className="grain relative overflow-hidden rounded-[30px] bg-ink p-7 text-white">
                  <div className="orb -right-16 -top-16 h-48 w-48 bg-indigo-600/40" />
                  <div className="relative">
                    <Pill tone="gold">Headquarters</Pill>
                    <h2 className="mt-4 font-display text-2xl font-black tracking-[-0.03em] text-white">
                      ARCH Institute
                    </h2>
                    <p className="mt-2 flex items-start gap-2 text-[14.5px] leading-relaxed text-slate-400">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-foil" />
                      41 Cathedral Road, Ashok Nagar, Bengaluru 560086, India
                    </p>
                    <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                      <a href={`tel:${HQ.admissions.replace(/\s/g, "")}`} className="flex items-center gap-2.5 text-slate-300 transition hover:text-foil">
                        <Phone className="h-4 w-4 text-foil" />
                        <span className="tnum">{HQ.admissions}</span>
                      </a>
                      <a href={`mailto:${HQ.email}`} className="flex items-center gap-2.5 text-slate-300 transition hover:text-foil">
                        <Mail className="h-4 w-4 text-foil" />
                        {HQ.email}
                      </a>
                      <p className="flex items-center gap-2.5 text-slate-300">
                        <Globe className="h-4 w-4 text-foil" />
                        Open Mon–Sat · 8 AM – 8 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={150}>
                <div className="glass rounded-[30px] p-7">
                  <h2 className="font-display text-xl font-black tracking-[-0.02em] text-slate-900">Phone directory</h2>
                  <ul className="mt-4 divide-y divide-slate-900/8">
                    {DIRECTORY.map((d) => (
                      <li key={d.k} className="flex items-start justify-between gap-4 py-3.5">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{d.k}</p>
                          <p className="mt-1 text-[13.5px] text-slate-500">{d.n}</p>
                        </div>
                        <a
                          href={`tel:${d.v.replace(/\s/g, "")}`}
                          className="tnum shrink-0 text-[14px] font-bold text-slate-800 transition hover:text-indigo-700"
                        >
                          {d.v}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Branch locator */}
          <div className="mt-14">
            <Reveal>
              <div className="flex items-center gap-3">
                <Pill tone="dark">
                  <Building2 className="h-3 w-3" /> Branch locator
                </Pill>
                <span className="h-px flex-1 bg-gradient-to-r from-slate-300/70 to-transparent" />
                <span className="tnum eyebrow text-slate-500">04 offices</span>
              </div>
            </Reveal>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {BRANCHES.map((b, i) => (
                <Reveal key={b.city} delay={i * 90}>
                  <article className="group flex h-full flex-col rounded-[24px] border border-white/80 bg-white/78 p-6 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-indigo-200/70 hover:shadow-[0_44px_80px_-46px_rgba(99,102,241,0.95)]">
                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 font-display text-[13px] font-black tracking-tight text-white">
                        {b.code}
                      </span>
                      <span className="rounded-full border border-slate-900/10 bg-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                        {b.tz}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-black tracking-[-0.02em] text-slate-900">{b.city}</h3>
                    <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-slate-600">{b.line}</p>
                    <a
                      href={`tel:${b.phone.replace(/[\s()+]/g, "")}`}
                      className="tnum mt-4 inline-flex items-center gap-2 text-[13.5px] font-bold text-slate-800 transition hover:text-indigo-700"
                    >
                      <Phone className="h-3.5 w-3.5 text-indigo-500" />
                      {b.phone}
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* closing band */}
          <Reveal>
            <div className="mt-14 flex flex-col items-center gap-5 rounded-[32px] bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-6 py-14 text-center text-white shadow-[0_50px_100px_-55px_rgba(99,102,241,1)]">
              <p className="eyebrow text-white/70">Still deciding?</p>
              <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.6vw,2.9rem)] font-black leading-[1.03] tracking-[-0.04em]">
                Talk to a mentor before you pay a rupee.
              </h2>
              <div className="grid max-w-3xl grid-cols-2 gap-6 border-t border-white/20 pt-6 sm:grid-cols-4">
                {[
                  { n: 18, s: "", l: "Campus hubs" },
                  { n: 4, s: "", l: "Global offices" },
                  { n: 42800, s: "", l: "Alumni" },
                  { n: 42, s: " min", l: "Avg. reply" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-2xl font-black tracking-[-0.03em]">
                      <Counter to={s.n} suffix={s.s} />
                    </p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/65">{s.l}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={() => open("enroll")} className={btnPrimary}>
                  Enroll Now
                </button>
                <button
                  onClick={() => toast("Callback requested", "An advisor will call you within 2 working hours.", "info")}
                  className="rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[13px] font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
                >
                  Request Callback
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
