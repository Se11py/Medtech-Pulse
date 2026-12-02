"use client";

import { BookOpen, Volume2, VolumeX } from "lucide-react";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import { Logo } from "./ui/Logo";

export function Header() {
  const { t, locale } = useT();
  const view = useStore((s) => s.view);
  const last = useStore((s) => s.lastNonSimView);
  const setView = useStore((s) => s.setView);
  const setLocale = useStore((s) => s.setLocale);
  const muted = useStore((s) => s.muted);
  const toggleMute = useStore((s) => s.toggleMute);
  const openGlossary = useStore((s) => s.openGlossary);

  const tabs = [
    { id: "shift" as const, label: t("navShift"), active: view !== "sim", go: () => setView(last) },
    { id: "sim" as const, label: t("navSim"), active: view === "sim", go: () => setView("sim") },
  ];

  return (
    <header className="on-ink sticky top-0 z-40 bg-ink-950 text-ink-text border-b border-white/5">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-14 flex items-center gap-3 sm:gap-6">
        <button
          type="button"
          onClick={() => {
            sfx.tap();
            setView(last);
          }}
          className="flex items-center gap-2.5 shrink-0"
          aria-label={t("appName")}
        >
          <Logo className="size-7" />
          <span className="hidden sm:flex flex-col leading-none text-left">
            <span className="font-semibold tracking-[-0.01em] text-[0.98rem]">MedTech Pulse</span>
            <span className="hidden lg:flex items-center gap-1.5 text-[0.7rem] text-ink-text-2 mt-1">
              <span className="relative inline-flex size-1.5">
                <span className="absolute inset-0 rounded-full bg-[#5fd28f] motion-safe:animate-ping opacity-60" />
                <span className="relative size-1.5 rounded-full bg-[#5fd28f]" />
              </span>
              {t("station")} · {t("analyzerOnline")}
            </span>
          </span>
        </button>

        <nav aria-label="Primary" className="flex items-center gap-1 h-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-current={tab.active ? "page" : undefined}
              onClick={() => {
                sfx.tap();
                tab.go();
              }}
              className={`relative h-full px-2 sm:px-3 text-[0.86rem] sm:text-[0.88rem] font-medium whitespace-nowrap transition-colors ${
                tab.active ? "text-white" : "text-ink-text-2 hover:text-white"
              }`}
            >
              {tab.label}
              {tab.active && <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#9fb0ff] rounded-t" />}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              sfx.tap();
              openGlossary();
            }}
            aria-label={t("navGlossary")}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-md text-[0.85rem] text-ink-text-2 hover:text-white hover:bg-white/5 transition-colors"
          >
            <BookOpen className="size-4" strokeWidth={1.75} aria-hidden />
            <span className="hidden md:inline">{t("navGlossary")}</span>
          </button>

          <div role="group" aria-label="Language" className="flex items-center h-8 rounded-md bg-white/5 p-0.5 text-[0.78rem] font-semibold">
            {(["th", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={locale === l}
                onClick={() => {
                  sfx.tap();
                  setLocale(l);
                }}
                className={`h-full px-2.5 rounded transition-colors ${
                  locale === l ? "bg-ink-text text-ink-950" : "text-ink-text-2 hover:text-white"
                }`}
              >
                {l === "th" ? "ไทย" : "EN"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              toggleMute();
              if (muted) setTimeout(() => sfx.toggle(true), 0);
            }}
            aria-pressed={!muted}
            aria-label={muted ? t("soundOff") : t("soundOn")}
            title={muted ? t("soundOff") : t("soundOn")}
            className="inline-flex items-center justify-center size-9 rounded-md text-ink-text-2 hover:text-white hover:bg-white/5 transition-colors"
          >
            {muted ? <VolumeX className="size-[18px]" strokeWidth={1.75} /> : <Volume2 className="size-[18px]" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  );
}
