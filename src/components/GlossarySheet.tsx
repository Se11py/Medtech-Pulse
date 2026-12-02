"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { GLOSSARY } from "@/lib/data/reference";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/hooks";

export function GlossarySheet() {
  const { t, tl } = useT();
  const open = useStore((s) => s.glossaryOpen);
  const q = useStore((s) => s.glossaryQuery);
  const setQ = useStore((s) => s.setGlossaryQuery);
  const close = useStore((s) => s.closeGlossary);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const id = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      restoreRef.current?.focus?.();
    };
  }, [open, close]);

  const query = q.trim().toLowerCase();
  const items = GLOSSARY.filter(
    (g) =>
      !query ||
      g.code.toLowerCase().includes(query) ||
      g.full.toLowerCase().includes(query) ||
      g.desc.th.toLowerCase().includes(query) ||
      g.desc.en.toLowerCase().includes(query) ||
      g.match.some((m) => m.toLowerCase().includes(query)),
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="glossary-title">
          <motion.div
            className="absolute inset-0 bg-ink-950/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            className="absolute right-0 top-0 h-full w-full max-w-[460px] bg-paper-2 shadow-[-12px_0_40px_-12px_rgba(11,19,48,.45)] flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-rule">
              <h2 id="glossary-title" className="text-[1.05rem] font-semibold">
                {t("glossaryTitle")}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label={t("close")}
                className="grid place-items-center size-9 rounded-md text-text-2 hover:bg-paper-3"
              >
                <X className="size-[18px]" strokeWidth={2} />
              </button>
            </div>
            <div className="px-5 py-3 border-b border-rule">
              <label className="relative block">
                <span className="sr-only">{t("glossarySearch")}</span>
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-text-3" strokeWidth={2} aria-hidden />
                <input
                  ref={inputRef}
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("glossarySearch")}
                  className="field-line w-full h-10 pl-6 text-[0.95rem] placeholder:text-text-3/80"
                />
              </label>
            </div>
            <ul className="flex-1 overflow-y-auto divide-y divide-rule">
              {items.length === 0 && <li className="px-5 py-6 text-[0.9rem] text-text-3">{t("glossaryNone")}</li>}
              {items.map((g) => (
                <li key={g.code} className="px-5 py-3.5">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold text-text text-[1rem]">{g.code}</span>
                    <span className="text-[0.8rem] text-text-3">{g.full}</span>
                  </div>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-text-2">{tl(g.desc)}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
