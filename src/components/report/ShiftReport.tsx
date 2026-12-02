"use client";

import { ArrowRight, Check, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { CASE_BY_ID } from "@/lib/data/cases";
import { PANEL_BY_ID } from "@/lib/data/catalog";
import { ROLE_BY_ID } from "@/lib/data/reference";
import { useStore, gradeFor } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import { PrimaryButton, SecondaryButton } from "../ui/bits";
import { CallLog } from "../shift/CallLog";

export function ShiftReport() {
  const { t, tl } = useT();
  const game = useStore((s) => s.game);
  const name = useStore((s) => s.name);
  const roleId = useStore((s) => s.roleId);
  const startShift = useStore((s) => s.startShift);
  const leave = useStore((s) => s.leaveShift);
  const setView = useStore((s) => s.setView);

  if (!game) {
    return (
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <PrimaryButton onClick={leave}>{t("backToCheckin")}</PrimaryButton>
      </div>
    );
  }

  const outcomes = game.outcomes;
  const score = outcomes.reduce((a, o) => a + o.total, 0);
  const max = Math.max(1, outcomes.length) * 100;
  const pct = Math.round((score / max) * 100);
  const correct = outcomes.filter((o) => o.correct).length;
  const crits = outcomes.filter((o) => CASE_BY_ID[o.caseId].call.kind === "critical");
  const critsCalled = crits.filter((o) => o.correct).length;
  const practice = game.mode === "practice";

  return (
    <div className="pb-16">
      <section className="on-ink bg-ink-900 text-ink-text">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-10 pb-12">
          <h1 className="text-[2rem] sm:text-[2.4rem] font-semibold tracking-[-0.02em] leading-tight">
            {practice ? t("practiceDone") : t("reportTitle")}
          </h1>
          <p className="mt-2 text-ink-text-2">
            {name.trim() ? (
              <span className="font-hand text-[1.15rem] text-[#c3cdff]">{name.trim()}</span>
            ) : (
              <span className="text-ink-text">{t("unnamed")}</span>
            )} · {tl(ROLE_BY_ID[roleId].name)}
            {!practice && <> · {t("reportSigned")}</>}
          </p>


        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 -mt-6 grid gap-6">
        <CallLog
          outcomes={outcomes}
          copy
          footer={
            <dl className="border-t-2 border-double border-rule-strong px-4 py-3 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-[0.86rem]">
              <dt className="sr-only">{t("tally")}</dt>
              <div className="flex items-baseline gap-2">
                <dt className="text-text-3">{t("total")}</dt>
                <dd className="font-mono tnum font-semibold text-[1.1rem]">
                  {score}<span className="text-text-3 font-normal text-[0.82rem]"> / {max}</span>
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-text-3">{t("correctCalls")}</dt>
                <dd className="font-mono tnum font-semibold">{correct}/{outcomes.length}</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-text-3">{t("criticalCalled")}</dt>
                <dd className="font-mono tnum font-semibold">{critsCalled}/{crits.length}</dd>
              </div>
              <div className="flex items-baseline gap-2 sm:ml-auto">
                <dt className="text-text-3">{t("grade")}</dt>
                <dd className="font-semibold text-text">
                  {t(gradeFor(pct))} <span className="font-mono tnum text-text-3 font-normal">{pct}%</span>
                </dd>
              </div>
            </dl>
          }
        />

        <section className="sheet" aria-labelledby="review-head">
          <div className="sheet-head">
            <h2 id="review-head" className="text-[0.95rem] font-semibold">
              {t("perCaseReview")}
            </h2>
          </div>
          <ol className="divide-y divide-rule">
            {outcomes.map((o, i) => {
              const c = CASE_BY_ID[o.caseId];
              const right = c.choices.find((ch) => ch.correct)!;
              return (
                <li key={`${o.caseId}-${i}`} className="px-4 sm:px-5 py-4 grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] md:gap-6">
                  <div className="flex gap-3">
                    <span
                      className={`mt-0.5 grid place-items-center size-6 shrink-0 rounded-full ${o.correct ? "bg-ok text-white" : "bg-crit text-white"}`}
                      aria-label={o.correct ? t("correct") : t("incorrect")}
                    >
                      {o.correct ? <Check className="size-3.5" strokeWidth={3} /> : <X className="size-3.5" strokeWidth={3} />}
                    </span>
                    <div>
                      <div className="font-mono text-[0.72rem] text-text-3">
                        {String(c.id).padStart(2, "0")} {c.code} · {tl(c.condition)}
                      </div>
                      <div className="font-semibold leading-snug text-[0.95rem]">{tl(c.title)}</div>
                      <div className="mt-1.5 flex flex-wrap gap-1 text-[0.72rem]">
                        <span className="text-text-3 mr-1">{t("yourOrder")}:</span>
                        {o.ordered.length === 0 && <span className="text-text-3">—</span>}
                        {o.ordered.map((id) => (
                          <span
                            key={id}
                            className={`rounded px-1.5 py-px font-medium ${
                              c.recommendedTests.includes(id) ? "bg-ok-bg text-ok" : "bg-paper-3 text-text-3"
                            }`}
                          >
                            {PANEL_BY_ID[id].short}
                          </span>
                        ))}
                        {c.recommendedTests
                          .filter((id) => !o.ordered.includes(id))
                          .map((id) => (
                            <span key={id} className="rounded px-1.5 py-px font-medium bg-canary-soft text-[#6a5600] line-through decoration-1">
                              {PANEL_BY_ID[id].short}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-[0.88rem] leading-relaxed text-text-2">{tl(right.explanation)}</p>
                  <div className="font-mono tnum text-[1rem] font-semibold md:text-right">
                    +{o.total}
                    <span className="text-[0.72rem] text-text-3 font-sans font-normal"> {t("pts")}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="flex flex-wrap gap-3">
          <PrimaryButton
            size="lg"
            onClick={() => {
              sfx.analyzerStart();
              startShift();
            }}
          >
            <RotateCcw className="size-[18px]" strokeWidth={2.2} aria-hidden />
            {t("newShift")}
          </PrimaryButton>
          <SecondaryButton
            size="lg"
            onClick={() => {
              sfx.tap();
              setView("sim");
            }}
          >
            <SlidersHorizontal className="size-[18px]" strokeWidth={2} aria-hidden />
            {t("navSim")}
          </SecondaryButton>
          <SecondaryButton
            size="lg"
            onClick={() => {
              sfx.tap();
              leave();
            }}
          >
            {t("backToCheckin")}
            <ArrowRight className="size-[18px]" strokeWidth={2} aria-hidden />
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
