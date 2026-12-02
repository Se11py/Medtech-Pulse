"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import type { ClinicalCase, Vitals } from "@/lib/types";
import { SeverityTag } from "../ui/bits";
import { BodyMap } from "./BodyMap";
import { Specimen } from "./Specimen";

export function PatientPanel({ c }: { c: ClinicalCase }) {
  const { t, tl, locale } = useT();
  const [active, setActive] = useState<string | null>(null);
  const activeSpot = c.hotspots.find((h) => h.id === active);

  return (
    <section className="sheet overflow-hidden" aria-labelledby="case-title">
      <div className="sheet-head bg-paper-3/60">
        <SeverityTag severity={c.severity} label={tl(c.condition)} />
        <span className="font-mono text-[0.74rem] text-text-2 tnum">{c.specimenId}</span>
      </div>

      <div className="px-5 pt-4 pb-5">
        <h2 id="case-title" className="text-[1.25rem] sm:text-[1.35rem] font-semibold leading-snug tracking-[-0.01em] text-balance">
          {tl(c.title)}
        </h2>
        <p className="mt-1.5 text-[0.86rem] text-text-3">
          {t("patient")} · {c.patient.sex === "F" ? t("female") : t("male")} {c.patient.age} {t("yrs")} · {tl(c.patient.ward)}
        </p>

        <div className="mt-4 border-t border-rule pt-3">
          <h3 className="text-[0.76rem] font-semibold text-text-3 mb-1">{t("complaint")}</h3>
          <p className="text-[0.95rem] leading-relaxed text-text text-pretty">{tl(c.symptoms)}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-[200px_1fr] border-t border-rule">
        <div className="relative bg-paper px-4 py-4 sm:border-r border-rule">
          <h3 className="text-[0.76rem] font-semibold text-text-3">{t("bodyMap")}</h3>
          <div className="mt-2">
            <BodyMap
              skin={c.skin}
              marks={c.marks}
              hotspots={c.hotspots}
              active={active}
              onPick={(id) => {
                sfx.tap();
                setActive(id);
              }}
              pinLabel={(h, i) => `${i + 1}. ${tl(h.label)}`}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="px-4 py-3 border-b border-rule min-h-[132px]">
            <ul className="flex flex-col gap-1">
              {c.hotspots.map((h, i) => (
                <li key={h.id}>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.tap();
                      setActive(h.id);
                    }}
                    aria-pressed={active === h.id}
                    className={`w-full flex items-start gap-2 text-left rounded px-1.5 py-1 text-[0.86rem] transition-colors ${
                      active === h.id ? "bg-paper-3 text-text font-semibold" : "text-text-2 hover:bg-paper-3"
                    }`}
                  >
                    <span className="mt-[3px] grid place-items-center size-4 shrink-0 rounded-full bg-ink-800 text-white font-mono text-[0.62rem] font-bold">
                      {i + 1}
                    </span>
                    {tl(h.label)}
                  </button>
                </li>
              ))}
            </ul>
            <AnimatePresence mode="wait">
              <motion.p
                key={active ?? "hint"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className={`mt-2 text-[0.85rem] leading-relaxed ${activeSpot ? "text-text" : "text-text-3"}`}
              >
                {activeSpot ? tl(activeSpot.detail) : t("bodyMapHint")}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="px-4 py-3 border-b border-rule">
            <h3 className="text-[0.76rem] font-semibold text-text-3 mb-2">{t("specimen")}</h3>
            <Specimen look={c.specimen} locale={locale} />
          </div>

          <div className="px-4 py-3">
            <h3 className="text-[0.76rem] font-semibold text-text-3 mb-2">{t("vitals")}</h3>
            <VitalsGrid v={c.vitals} />
            <Rhythm kind={c.vitals.rhythm ?? "sinus"} hr={c.vitals.hr} />
          </div>
        </div>
      </div>
    </section>
  );
}

function VitalsGrid({ v }: { v: Vitals }) {
  const sys = Number(v.bp.split("/")[0]);
  const items: { k: string; val: string; unit: string; dir: "up" | "down" | null }[] = [
    { k: "T", val: v.t.toFixed(1), unit: "°C", dir: v.t >= 38 ? "up" : v.t < 36 ? "down" : null },
    { k: "HR", val: String(v.hr), unit: "/min", dir: v.hr > 100 ? "up" : v.hr < 60 ? "down" : null },
    { k: "BP", val: v.bp, unit: "mmHg", dir: sys < 90 ? "down" : sys >= 150 ? "up" : null },
    { k: "RR", val: String(v.rr), unit: "/min", dir: v.rr > 20 ? "up" : null },
    { k: "SpO₂", val: String(v.spo2), unit: "%", dir: v.spo2 < 95 ? "down" : null },
  ];
  return (
    <dl className="grid grid-cols-3 gap-x-3 gap-y-2">
      {items.map((it) => (
        <div key={it.k} className="min-w-0">
          <dt className="text-[0.68rem] text-text-3">{it.k}</dt>
          <dd className={`font-mono tnum text-[0.9rem] font-medium flex items-center gap-0.5 ${it.dir ? "text-crit" : "text-text"}`}>
            <span className="whitespace-nowrap">{it.val}</span>
            {it.dir === "up" && <ArrowUp className="size-3 shrink-0" strokeWidth={2.6} aria-label="high" />}
            {it.dir === "down" && <ArrowDown className="size-3 shrink-0" strokeWidth={2.6} aria-label="low" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Small monitor trace. The peaked-T pattern is a real clue in the hyperkalemia case. */
function Rhythm({ kind, hr }: { kind: "sinus" | "tachy" | "peaked-t"; hr: number }) {
  const beat =
    kind === "peaked-t"
      ? "l6 0 l2 -2 l2 2 l3 0 l2 3 l2 -18 l2 20 l2 -5 l3 0 l4 -14 l4 14 l14 0"
      : "l6 0 l2 -3 l2 3 l3 0 l2 3 l2 -18 l2 20 l2 -5 l4 0 l3 -4 l3 4 l14 0";
  const width = kind === "tachy" ? 40 : kind === "peaked-t" ? 58 : 50;
  const beats = Math.ceil(480 / width) + 1;
  const d = `M0 30 ${Array.from({ length: beats }, () => beat).join(" ")}`;
  const dur = (60 / hr) * (240 / width) * 2;
  return (
    <div className="mt-3 rounded bg-ink-950 overflow-hidden h-12 relative" aria-hidden>
      <motion.svg
        viewBox="0 0 240 44"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-0 h-full w-[200%]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: dur, repeat: Infinity, ease: "linear" }}
      >
        <path d={d} transform="scale(0.5 1)" fill="none" stroke={kind === "peaked-t" ? "#ffb35c" : "#5fd28f"} strokeWidth="2.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </motion.svg>
      <span className="absolute right-2 top-1 font-mono text-[0.65rem] text-[#5fd28f]">HR {hr}</span>
    </div>
  );
}
