import type { ReactNode } from "react";
import { Reveal, Pill } from "./ui";

export default function PageHero({
  eyebrow,
  title,
  lead,
  index,
  label,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  index: string;
  label: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-6 sm:pb-16">
      <div className="orb -left-32 -top-20 h-[380px] w-[380px] bg-indigo-500/20" />
      <div className="orb -right-24 top-10 h-[320px] w-[320px] bg-purple-500/16" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 30% 0%, #000 20%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-[112px_minmax(0,1fr)]">
          <div className="hidden lg:block border-l border-slate-900/12" aria-hidden="true">
            <div className="py-3 pl-5">
              <div className="eyebrow tnum text-indigo-600">{index}</div>
              <div className="mt-3 max-w-[70px] text-[10px] font-semibold uppercase leading-[1.5] tracking-[0.18em] text-slate-500">
                {label}
              </div>
            </div>
          </div>
          <div className="lg:pl-10">
            <Reveal>
              <Pill>{eyebrow}</Pill>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-black leading-[0.95] tracking-[-0.045em] text-slate-900">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-xl text-[16.5px] leading-relaxed text-slate-600">{lead}</p>
                {children}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
