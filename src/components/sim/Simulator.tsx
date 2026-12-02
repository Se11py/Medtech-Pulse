"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { TriangleAlert } from "lucide-react";
import { SIM_PARAMS, PRESETS, FOLLOW_UPS, classify, type SimParam, type SimValues, type SimFlag } from "@/lib/data/simulator";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import type { Flag } from "@/lib/types";
import { FlagBadge, flagValueClass } from "../ui/bits";

export function Simulator() {
  const { t, tl } = useT();
  const [values, setValues] = useState<SimValues>(PRESETS[0].values);
  const [preset, setPreset] = useState<string | null>("normal");

  const flags = useMemo(
    () => Object.fromEntries(SIM_PARAMS.map((p) => [p.key, classify(p, values[p.key])])) as Record<SimParam["key"], SimFlag>,
    [values],
  );
  const abnormal = SIM_PARAMS.filter((p) => flags[p.key] !== "normal");
  const critical = abnormal.some((p) => flags[p.key].startsWith("crit"));
  const followUps = Array.from(
    new Set(
      abnormal
        .map((p) => FOLLOW_UPS[`${p.key}:${flags[p.key].toLowerCase().includes("low") ? "low" : "high"}` as const])
        .filter(Boolean) as string[],
    ),
  );

  const status = critical
    ? { cls: "bg-crit text-white", text: t("simCritical") }
    : abnormal.length
      ? { cls: "bg-high-bg text-high", text: t("simReview") }
      : { cls: "bg-ok-bg text-ok", text: t("simNormalTag") };

  return (
    <div className="pb-16">
      <section className="on-ink bg-ink-900 text-ink-text">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-10 pb-14">
          <h1 className="text-[2rem] sm:text-[2.4rem] font-semibold tracking-[-0.02em] leading-tight">{t("simTitle")}</h1>
          <p className="mt-3 max-w-[40rem] text-ink-text-2 leading-relaxed">{t("simLede")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={t("presets")}>
            <span className="text-[0.76rem] text-ink-text-2 mr-1">{t("presets")}</span>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={preset === p.id}
                onClick={() => {
                  sfx.tap();
                  setValues(p.values);
                  setPreset(p.id);
                }}
                className={`h-8 px-3 rounded-full text-[0.82rem] font-medium border transition-colors ${
                  preset === p.id
                    ? "bg-ink-text text-ink-950 border-ink-text"
                    : "border-ink-700 text-ink-text-2 hover:text-white hover:border-ink-text-2"
                }`}
              >
                {tl(p.name)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 -mt-6 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] items-start">
        <section className="sheet" aria-label={t("simTitle")}>
          <div className="sheet-head justify-end text-[0.74rem] text-text-3">
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-2.5 rounded-sm bg-ok/40" />
              {t("refRange")}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-2.5 rounded-sm hatch-crit border border-stamp/30" />
              {t("critZone")}
            </span>
          </div>
          <ul className="divide-y divide-rule">
            {SIM_PARAMS.map((p) => (
              <ParamRow
                key={p.key}
                p={p}
                value={values[p.key]}
                flag={flags[p.key]}
                onChange={(v) => {
                  setValues((s) => ({ ...s, [p.key]: v }));
                  setPreset(null);
                }}
              />
            ))}
          </ul>
        </section>

        <aside className="sheet lg:sticky lg:top-20" aria-live="polite">
          <div className="sheet-head">
            <h2 className="text-[0.95rem] font-semibold">{t("simFindings")}</h2>
            <span className="font-mono tnum text-[0.8rem] text-text-3">{abnormal.length}/{SIM_PARAMS.length}</span>
          </div>
          <div className="p-4 grid gap-4">
            <div className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-[0.9rem] font-semibold ${status.cls}`}>
              {critical && <TriangleAlert className="size-4 shrink-0" strokeWidth={2.4} aria-hidden />}
              {status.text}
            </div>
            {abnormal.length === 0 ? (
              <p className="text-[0.88rem] text-text-3">{t("simAllNormal")}</p>
            ) : (
              <ul className="grid gap-2">
                {abnormal.map((p) => (
                  <li key={p.key} className="flex items-center justify-between gap-3 text-[0.88rem]">
                    <span>
                      <span className="font-semibold">{p.abbr}</span>{" "}
                      <span className={`font-mono tnum ${flagValueClass(flags[p.key] as Flag)}`}>
                        {values[p.key].toFixed(p.decimals)}
                      </span>{" "}
                      <span className="text-text-3 text-[0.78rem]">{p.unit}</span>
                    </span>
                    <FlagBadge flag={flags[p.key] as Flag} />
                  </li>
                ))}
              </ul>
            )}
            {followUps.length > 0 && (
              <div className="border-t border-rule pt-3">
                <h3 className="text-[0.76rem] font-semibold text-text-3 mb-1.5">{t("followUp")}</h3>
                <ul className="grid gap-1 text-[0.86rem] text-text-2">
                  {followUps.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-[9px] size-1 rounded-full bg-text-3 shrink-0" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function ParamRow({ p, value, flag, onChange }: { p: SimParam; value: number; flag: SimFlag; onChange: (v: number) => void }) {
  const { tl } = useT();
  const span = p.max - p.min;
  const pos = (v: number) => ((v - p.min) / span) * 100;
  const id = `sim-${p.key}`;

  return (
    <li className="px-4 sm:px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="flex items-baseline gap-2">
          <span className="font-semibold text-[1rem]">{p.abbr}</span>
          <span className="text-[0.82rem] text-text-3">{tl(p.name)}</span>
        </label>
        <span className="flex items-center gap-3">
          <FlagBadge flag={flag as Flag} />
          <span className={`font-mono tnum text-[1.15rem] min-w-[4.5rem] text-right ${flagValueClass(flag as Flag)}`}>
            {value.toFixed(p.decimals)}
            <span className="ml-1 text-[0.72rem] font-sans font-normal text-text-3">{p.unit}</span>
          </span>
        </span>
      </div>

      {/* reference scale */}
      <div className="relative mt-2.5 h-7">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 rounded-full bg-paper-3 overflow-hidden">
          {p.critLow !== undefined && <div className="absolute inset-y-0 left-0 hatch-crit" style={{ width: `${pos(p.critLow)}%` }} />}
          {p.critHigh !== undefined && <div className="absolute inset-y-0 right-0 hatch-crit" style={{ width: `${100 - pos(p.critHigh)}%` }} />}
          <div className="absolute inset-y-0 bg-ok/35" style={{ left: `${pos(p.refLow)}%`, width: `${pos(p.refHigh) - pos(p.refLow)}%` }} />
        </div>
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 h-4 w-[3px] -ml-[1.5px] rounded-full bg-text pointer-events-none"
          animate={{ left: `${pos(value)}%` }}
          transition={{ type: "spring", stiffness: 700, damping: 40 }}
          aria-hidden
        />
        <input
          id={id}
          type="range"
          className="sim-range absolute inset-0"
          min={p.min}
          max={p.max}
          step={p.step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={`${value.toFixed(p.decimals)} ${p.unit}`}
        />
      </div>
      <div className="relative h-4 mt-0.5 font-mono tnum text-[0.68rem] text-text-3">
        <span className="absolute -translate-x-1/2" style={{ left: `${pos(p.refLow)}%` }}>{p.refLow}</span>
        <span className="absolute -translate-x-1/2" style={{ left: `${pos(p.refHigh)}%` }}>{p.refHigh}</span>
      </div>
    </li>
  );
}
