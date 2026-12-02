"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Check, FlaskConical, Play, X } from "lucide-react";
import { CONTAINERS, PANELS, PANEL_BY_ID } from "@/lib/data/catalog";
import { glossaryFor } from "@/lib/data/reference";
import { useStore, gradeOrder, formatClock } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import type { ClinicalCase, LabRow, TestId } from "@/lib/types";
import { FlagBadge, PrimaryButton, SecondaryButton, TubeIcon, flagValueClass, isCritical } from "../ui/bits";
import { Stamp } from "./Stamp";

const STAGES = ["stageScan", "stageRun", "stageVerify"] as const;

export function Workflow({ c }: { c: ClinicalCase }) {
  const { t } = useT();
  const game = useStore((s) => s.game)!;
  const phase = game.phase;
  const outcome = phase === "done" ? game.outcomes[game.outcomes.length - 1] : undefined;
  const step = phase === "order" ? 1 : phase === "analyzing" ? 2 : phase === "decide" ? 3 : 4;

  // tests whose results are visible: what was ordered, or everything recommended after a timeout
  const shownTests: TestId[] =
    outcome && outcome.choiceIdx === null && phase === "done"
      ? Array.from(new Set([...game.ordered, ...c.recommendedTests]))
      : game.ordered;

  return (
    <section className="sheet" aria-label="Workflow">
      <ol className="grid grid-cols-3 border-b border-rule text-[0.84rem]">
        {(["step1", "step2", "step3"] as const).map((k, i) => {
          const n = i + 1;
          const state = step > n ? "done" : step === n ? "active" : "todo";
          return (
            <li
              key={k}
              aria-current={state === "active" ? "step" : undefined}
              className={`relative flex items-center gap-2 px-4 py-3 ${i > 0 ? "border-l border-rule" : ""} ${
                state === "active" ? "text-pen font-semibold" : state === "done" ? "text-text-2" : "text-text-3"
              }`}
            >
              <span
                className={`grid place-items-center size-5 rounded-full text-[0.68rem] font-bold tnum ${
                  state === "done" ? "bg-ok text-white" : state === "active" ? "bg-pen text-white" : "border border-rule-strong"
                }`}
              >
                {state === "done" ? <Check className="size-3" strokeWidth={3} /> : n}
              </span>
              {t(k)}
              {state === "active" && <motion.span layoutId="step-underline" className="absolute inset-x-0 -bottom-px h-[2px] bg-pen" />}
            </li>
          );
        })}
      </ol>

      <div className="p-4 sm:p-5 grid grid-cols-[minmax(0,1fr)] gap-5">
        <OrderPanel c={c} />
        <AnimatePresence initial={false}>
          {phase === "analyzing" && <Analyzer key="an" />}
        </AnimatePresence>
        {(phase === "decide" || phase === "done") && shownTests.length > 0 && (
          <Results c={c} tests={shownTests} stamped={Boolean(outcome?.correct)} clock={outcome?.clock} />
        )}
        {(phase === "decide" || phase === "done") && <Actions c={c} />}
      </div>
    </section>
  );
}

/* ---------------- step 1: order ---------------- */

function OrderPanel({ c }: { c: ClinicalCase }) {
  const { t, tl } = useT();
  const game = useStore((s) => s.game)!;
  const toggle = useStore((s) => s.toggleOrder);
  const run = useStore((s) => s.runAnalysis);
  const [nag, setNag] = useState(false);
  const locked = game.phase !== "order";
  const done = game.phase === "done";

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h3 className="text-[1rem] font-semibold flex items-center gap-2">
          <FlaskConical className="size-4 text-text-3" strokeWidth={2} aria-hidden />
          {t("orderTitle")}
        </h3>
        <span className={`text-[0.8rem] ${nag ? "text-crit font-medium" : "text-text-3"}`} aria-live="polite">
          {nag ? t("orderNone") : t("orderHint")}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2" role="group" aria-label={t("orderTitle")}>
        {PANELS.map((p) => {
          const on = game.ordered.includes(p.id);
          const recommended = c.recommendedTests.includes(p.id);
          const reveal = done && (on || recommended);
          return (
            <button
              key={p.id}
              type="button"
              disabled={locked}
              aria-pressed={on}
              onClick={() => {
                sfx.toggle(!on);
                setNag(false);
                toggle(p.id);
              }}
              style={{ boxShadow: `inset 0 3px 0 ${CONTAINERS[p.container].cap}` }}
              className={`group relative text-left rounded-md border px-2.5 pt-2.5 pb-2 transition-[border-color,background-color,box-shadow] duration-150 ${
                on
                  ? "border-pen bg-pen-soft outline outline-1 outline-pen -outline-offset-2"
                  : "border-rule bg-paper-2 hover:border-rule-strong hover:bg-white"
              } ${locked && !on ? "opacity-55" : ""} disabled:cursor-default`}
            >
              <span className="flex items-center justify-between gap-1">
                <span className={`flex items-center gap-1.5 font-semibold text-[0.84rem] ${on ? "text-pen" : "text-text"}`}>
                  <TubeIcon container={p.container} className="h-5 w-3 text-text-3" />
                  {p.short}
                </span>
                <span
                  className={`grid place-items-center size-4 rounded-[3px] border ${
                    on ? "bg-pen border-pen text-white" : "border-rule-strong bg-white"
                  }`}
                  aria-hidden
                >
                  {on && <Check className="size-3" strokeWidth={3.2} />}
                </span>
              </span>
              <span className="block mt-1 text-[0.72rem] leading-snug text-text-3">{tl(p.subtitle)}</span>
              {reveal && (
                <span
                  className={`absolute -top-2 right-1.5 rounded px-1 text-[0.62rem] font-bold ${
                    recommended && on ? "bg-ok text-white" : recommended ? "bg-canary text-[#5c4a00]" : "bg-paper-3 text-text-3"
                  }`}
                >
                  {recommended && on ? t("keyPanel") : recommended ? t("notOrdered") : t("extraPanel")}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {game.phase === "order" && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PrimaryButton
            onClick={() => {
              if (run()) sfx.analyzerStart();
              else {
                sfx.deny();
                setNag(true);
              }
            }}
          >
            <Play className="size-4" strokeWidth={2.4} aria-hidden />
            {t("runAnalysis")}
          </PrimaryButton>
          <span className="text-[0.8rem] text-text-3 tnum">
            {game.ordered.length} {t("selected")}
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------------- step 2: analyzer ---------------- */

function Analyzer() {
  const { t } = useT();
  const finish = useStore((s) => s.finishAnalysis);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 520),
      setTimeout(() => setStage(2), 1050),
      setTimeout(() => finish(), 1550),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finish]);

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="rounded-md bg-ink-950 text-ink-text px-4 py-3.5" role="status" aria-live="polite">
        <div className="flex items-center justify-between text-[0.8rem] mb-2.5">
          <span className="font-semibold">{t("analyzing")}…</span>
          <span className="font-mono tnum text-ink-text-2">{Math.round(((stage + 1) / 3) * 100)}%</span>
        </div>
        <div className="h-1 rounded-full bg-ink-700 overflow-hidden mb-3">
          <motion.div
            className="h-full bg-[#9fb0ff]"
            initial={{ width: "4%" }}
            animate={{ width: `${((stage + 1) / 3) * 100}%` }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <ol className="grid gap-1 text-[0.8rem]">
          {STAGES.map((k, i) => (
            <li key={k} className={`flex items-center gap-2 ${i <= stage ? "text-ink-text" : "text-ink-text-2/50"}`}>
              {i < stage ? (
                <Check className="size-3.5 text-[#5fd28f]" strokeWidth={3} />
              ) : i === stage ? (
                <span className="size-3.5 grid place-items-center">
                  <span className="size-2 rounded-full bg-[#9fb0ff] motion-safe:animate-pulse" />
                </span>
              ) : (
                <span className="size-3.5" />
              )}
              {t(k)}
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}

/* ---------------- results ---------------- */

function Results({ c, tests, stamped, clock }: { c: ClinicalCase; tests: TestId[]; stamped: boolean; clock?: number }) {
  const { t, tl } = useT();
  const openGlossary = useStore((s) => s.openGlossary);
  const game = useStore((s) => s.game)!;
  const rows = useMemo(
    () => tests.flatMap((id) => (c.results[id] ?? []).map((r) => ({ panel: id, row: r }))),
    [c, tests],
  );
  const tier = gradeOrder(c.id, game.ordered).tier;
  const alarmed = useRef(false);

  useEffect(() => {
    if (!alarmed.current && game.phase === "decide" && rows.some((r) => isCritical(r.row.flag))) {
      alarmed.current = true;
      setTimeout(() => sfx.alarm(), rows.length * 70 + 120);
    }
  }, [game.phase, rows]);

  const tierBadge = {
    full: { k: "orderFull" as const, cls: "bg-ok-bg text-ok", pts: 20 },
    partial: { k: "orderPartial" as const, cls: "bg-high-bg text-high", pts: 10 },
    miss: { k: "orderMiss" as const, cls: "bg-low-bg text-low", pts: 5 },
  }[tier];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h3 className="text-[1rem] font-semibold">{t("resultsTitle")}</h3>
        <div className="flex items-center gap-2">
          {game.ordered.length > 0 && (
            <span className={`rounded px-2 py-0.5 text-[0.76rem] font-semibold ${tierBadge.cls}`}>
              {t(tierBadge.k)} <span className="font-mono">+{tierBadge.pts}</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              sfx.tap();
              openGlossary();
            }}
            className="inline-flex items-center gap-1 h-7 px-2 rounded text-[0.78rem] text-text-2 hover:text-pen hover:bg-pen-soft/60"
          >
            <BookOpen className="size-3.5" strokeWidth={2} aria-hidden />
            {t("navGlossary")}
          </button>
        </div>
      </div>
      {tier !== "full" && game.ordered.length > 0 && (
        <p className="mb-2 text-[0.8rem] text-text-3">
          {t("recommendedWere")}: <span className="font-medium text-text-2">{c.recommendedTests.map((id) => PANEL_BY_ID[id].short).join(" · ")}</span>
        </p>
      )}

      <div className="relative rounded-md border border-rule mb-16">
        <div className="overflow-x-auto rounded-md">
          <table className="w-full text-[0.86rem] sm:min-w-[520px]">
            <thead className="bg-paper-3/70 text-[0.72rem] text-text-3">
              <tr>
                <th scope="col" className="text-left font-medium px-3 py-2">{t("colTest")}</th>
                <th scope="col" className="text-right font-medium px-3 py-2">{t("colResult")}</th>
                <th scope="col" className="hidden sm:table-cell text-left font-medium px-3 py-2">{t("colRef")}</th>
                <th scope="col" className="text-left font-medium px-3 py-2">{t("colFlag")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ panel, row }, i) => (
                <ResultRow key={`${panel}-${row.abbr}-${i}`} row={row} i={i} panel={panel} onAbbr={(q) => openGlossary(q)} tl={tl} />
              ))}
            </tbody>
          </table>
        </div>
        <AnimatePresence>
          {stamped && clock !== undefined && (
            <Stamp kind={c.call.kind} label={c.call.kind === "critical" ? t("stampCritical") : t("stampUrgent")} time={formatClock(clock)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ResultRow({
  row,
  i,
  panel,
  onAbbr,
  tl,
}: {
  row: LabRow;
  i: number;
  panel: TestId;
  onAbbr: (q: string) => void;
  tl: (v: { th: string; en: string }) => string;
}) {
  const crit = isCritical(row.flag);
  const g = glossaryFor(row.abbr);
  useEffect(() => {
    const id = setTimeout(() => sfx.analyzerRow(), i * 70);
    return () => clearTimeout(id);
  }, [i]);
  return (
    <motion.tr
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.07, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`border-t border-rule/80 ${crit ? "bg-crit-bg/60" : ""}`}
    >
      <td className="px-3 py-2 align-top">
        <span className="flex items-center gap-1.5">
          <TubeIcon container={PANEL_BY_ID[panel].container} className="h-3.5 w-2 text-text-3 shrink-0" />
          {g ? (
            <button
              type="button"
              onClick={() => onAbbr(g.code)}
              className="font-semibold underline decoration-dotted decoration-text-3 underline-offset-[3px] hover:text-pen hover:decoration-pen"
            >
              {row.abbr}
            </button>
          ) : (
            <span className="font-semibold">{row.abbr}</span>
          )}
        </span>
        <span className="block text-[0.74rem] text-text-3 pl-3.5">{tl(row.meaning)}</span>
      </td>
      <td className={`px-3 py-2 text-right align-top ${/\d/.test(row.value) ? "font-mono tnum sm:whitespace-nowrap" : "font-sans text-[0.84rem]"} ${flagValueClass(row.flag)}`}>
        {row.value}
        <span className="sm:hidden block mt-0.5 text-[0.7rem] font-normal text-text-3">{row.ref}</span>
      </td>
      <td className={`hidden sm:table-cell px-3 py-2 align-top text-[0.76rem] text-text-3 whitespace-nowrap ${/\d/.test(row.ref) ? "font-mono tnum" : "font-sans"}`}>{row.ref}</td>
      <td className="px-3 py-2 align-top">
        <FlagBadge flag={row.flag} note={row.note ? tl(row.note) : undefined} />
      </td>
    </motion.tr>
  );
}

/* ---------------- step 3: actions ---------------- */

function Actions({ c }: { c: ClinicalCase }) {
  const { t, tl } = useT();
  const game = useStore((s) => s.game)!;
  const choose = useStore((s) => s.choose);
  const next = useStore((s) => s.nextCase);
  const decided = game.phase === "done";
  const outcome = decided ? game.outcomes[game.outcomes.length - 1] : undefined;
  const isLast = game.index + 1 >= game.caseIds.length;
  const feedbackRef = useRef<HTMLDivElement>(null);

  // stable shuffled order so the right answer isn't always first
  const order = useMemo(() => {
    const idx = c.choices.map((_, i) => i);
    let seed = c.id * 9301 + game.index * 49297 + game.caseIds.reduce((a, b) => a + b, 0);
    for (let i = idx.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = Math.floor((seed / 233280) * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }, [c, game.index, game.caseIds]);

  const pick = (orig: number) => {
    if (decided) return;
    const correct = c.choices[orig].correct;
    choose(orig);
    if (correct) {
      sfx.correct();
      sfx.stamp(0.32);
    } else sfx.wrong();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (useStore.getState().glossaryOpen) return;
      const n = Number(e.key);
      if (!decided && n >= 1 && n <= order.length) pick(order[n - 1]);
      if (decided && e.key === "Enter" && document.activeElement === document.body) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (decided) feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [decided]);

  const correctIdx = c.choices.findIndex((ch) => ch.correct);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h3 className="text-[1rem] font-semibold">{t("actionTitle")}</h3>
        {!decided && <span className="hidden sm:inline text-[0.78rem] text-text-3">{t("actionHint")}</span>}
      </div>
      <ol className="rounded-md border border-rule bg-paper-2 divide-y divide-rule overflow-hidden" role="radiogroup" aria-label={t("actionTitle")}>
        {order.map((orig, pos) => {
          const ch = c.choices[orig];
          const chosen = outcome?.choiceIdx === orig;
          const revealCorrect = decided && ch.correct;
          const cls = !decided
            ? "hover:bg-pen-soft/40"
            : revealCorrect
              ? "bg-ok-bg"
              : chosen
                ? "bg-crit-bg"
                : "opacity-55";
          return (
            <li key={orig}>
              <button
                type="button"
                role="radio"
                aria-checked={chosen}
                disabled={decided}
                onClick={() => pick(orig)}
                className={`group w-full flex items-start gap-3 text-left px-3.5 py-3 transition-[background-color,opacity] duration-150 disabled:cursor-default ${cls}`}
              >
                <span
                  className={`mt-[3px] grid place-items-center size-[18px] shrink-0 rounded-full border-2 ${
                    revealCorrect ? "border-ok bg-ok text-white" : chosen ? "border-crit bg-crit text-white" : "border-rule-strong bg-white group-hover:border-pen"
                  }`}
                  aria-hidden
                >
                  {revealCorrect ? <Check className="size-3" strokeWidth={3.4} /> : chosen ? <X className="size-3" strokeWidth={3.4} /> : null}
                </span>
                <span className="flex-1 text-[0.92rem] leading-relaxed text-text">{tl(ch.text)}</span>
                {!decided && <kbd className="hidden sm:inline-block mt-0.5 font-mono text-[0.7rem] text-text-3 border border-rule rounded px-1.5">{pos + 1}</kbd>}
              </button>
            </li>
          );
        })}
      </ol>

      <AnimatePresence>
        {decided && outcome && (
          <motion.div
            ref={feedbackRef}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className={`mt-4 rounded-md border p-4 ${outcome.correct ? "border-ok/40 bg-ok-bg/50" : "border-crit/30 bg-crit-bg/50"}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className={`text-[1.02rem] font-semibold ${outcome.correct ? "text-ok" : "text-crit"}`}>
                {outcome.choiceIdx === null ? t("timeout") : outcome.correct ? t("correct") : t("incorrect")}
              </h4>
              <span className="font-mono tnum text-[1.1rem] font-semibold text-text">
                +{outcome.total} <span className="text-[0.78rem] font-sans font-normal text-text-3">{t("pts")}</span>
              </span>
            </div>
            <p className="mt-1.5 text-[0.92rem] leading-relaxed text-text">
              {outcome.choiceIdx !== null && !outcome.correct ? (
                <>
                  {tl(c.choices[outcome.choiceIdx].explanation)}{" "}
                  <span className="block mt-2">
                    <span className="font-semibold">{t("rightAnswer")}:</span> {tl(c.choices[correctIdx].explanation)}
                  </span>
                </>
              ) : (
                tl(c.choices[outcome.choiceIdx ?? correctIdx].explanation)
              )}
            </p>
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.78rem] text-text-3">
              <div className="flex gap-1">
                <dt>{t("breakdownOrder")}</dt>
                <dd className="font-mono tnum text-text-2">+{outcome.orderPts}</dd>
              </div>
              <div className="flex gap-1">
                <dt>{t("breakdownCall")}</dt>
                <dd className="font-mono tnum text-text-2">+{outcome.callPts}</dd>
              </div>
              <div className="flex gap-1">
                <dt>{t("breakdownSpeed")}</dt>
                <dd className="font-mono tnum text-text-2">+{outcome.speedPts}</dd>
              </div>
            </dl>
            <div className="mt-4 flex justify-end">
              {isLast ? (
                <PrimaryButton
                  onClick={() => {
                    sfx.tap();
                    next();
                  }}
                  autoFocus
                >
                  {t("toReport")}
                  <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
                </PrimaryButton>
              ) : (
                <SecondaryButton
                  onClick={() => {
                    sfx.tap();
                    next();
                  }}
                  autoFocus
                  className="!border-pen !text-pen"
                >
                  {t("nextCase")}
                  <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
                </SecondaryButton>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
