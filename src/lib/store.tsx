import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type ToastKind = "success" | "info" | "gold";
type ToastItem = { id: number; title: string; body?: string; kind: ToastKind };

export type ModalKind = "enroll" | "call" | "syllabus";

type AppCtx = {
  toast: (title: string, body?: string, kind?: ToastKind) => void;
  open: (kind: ModalKind, payload?: string) => void;
  close: () => void;
  modal: { kind: ModalKind; payload?: string } | null;
};

const Ctx = createContext<AppCtx | null>(null);

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp must be used inside <AppProvider>");
  return c;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modal, setModal] = useState<{ kind: ModalKind; payload?: string } | null>(null);
  const seq = useRef(0);

  const toast = useCallback((title: string, body?: string, kind: ToastKind = "success") => {
    const id = ++seq.current;
    setToasts((t) => [...t, { id, title, body, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4600);
  }, []);

  const open = useCallback((kind: ModalKind, payload?: string) => setModal({ kind, payload }), []);
  const close = useCallback(() => setModal(null), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ toast, open, close, modal }), [toast, open, close, modal]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} />
    </Ctx.Provider>
  );
}

function ToastStack({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-white/70 bg-white/85 px-4 py-3.5 shadow-[0_30px_60px_-30px_rgba(30,27,75,0.55)] backdrop-blur-xl"
        >
          <span
            className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${
              t.kind === "gold" ? "bg-amber-100 text-amber-700" : t.kind === "info" ? "bg-indigo-100 text-indigo-600" : "bg-emerald-100 text-emerald-600"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              {t.kind === "info" ? <path d="M12 16v-4M12 8h.01" /> : <path d="M20 6 9 17l-5-5" />}
            </svg>
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">{t.title}</p>
            {t.body && <p className="mt-0.5 text-[13px] leading-snug text-slate-500">{t.body}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
