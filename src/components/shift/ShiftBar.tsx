"use client";

import { useState } from "react";
import { Check, LogOut, Shuffle, X } from "lucide-react";
import { motion } from "motion/react";
import { useStore, CASE_TIME, formatClock, shiftClock } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";

export function ShiftBar() {
  const { t } = useT();
  const game = useStore((s) => s.game)!;
  const reroll = useStore((s) => s.reroll);
  const leave = useStore((s) => s.leaveShift);
  const [confirmLeave, setConfirmLeave] = useState(false);

  const score = game.outcomes.reduce((a, o) => a + o.total, 0);
  const clock = shiftClock(game.index, game.timeLeft);
  const paused = game.phase === "analyzing";
  const finished = game.phase === "done";
  const urgent = !finished && !paused && game.timeLeft <= 15;
  const pct = game.timeLeft / CASE_TIME;

  return (
    <div className="on-ink bg-ink-900 text-ink-text border-b border-black/20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-3">
        {/* shift clock */}
        <div className="flex items-baseline gap-2">
          <span className="sr-only">{t("shiftClock")}</span>
          <span className="font-mono tnum text-[1.65rem] font-medium tracking-[-0.03em] text-white leading-none">
            {formatClock(clock)}
          </span>
          {game.mode === "practice" && (
            <span className="text-[0.72rem] rounded bg-white/10 px-1.5 py-0.5 text-ink-text-2">{t("practice")}</span>
          )}
        </div>

        {/* case route */}
        <ol className="flex items-center" aria-label={`${t("caseOf")} ${game.index + 1}/${game.caseIds.length}`}>
          {game.caseIds.map((id, i) => {
            const o = game.outcomes[i];
            const current = i === game.index;
            return (
              <li key={`${id}-${i}`} className="flex items-center">
                {i > 0 && <span className={`w-5 sm:w-7 h-[2px] ${i <= game.index ? "bg-[#9fb0ff]/70" : "bg-ink-700"}`} aria-hidden />}
                <span
                  className={`grid place-items-center rounded-full font-mono text-[0.7rem] font-bold tnum transition-all ${
                    o
                      ? o.correct
                        ? "size-6 bg-[#5fd28f] text-ink-950"
                        : "size-6 bg-stamp text-white"
                      : current
                        ? "size-7 bg-[#9fb0ff] text-ink-950 ring-4 ring-[#9fb0ff]/20"
                        : "size-6 border-2 border-ink-700 text-ink-text-2"
                  }`}
                  aria-current={current ? "step" : undefined}
                >
                  {o ? o.correct ? <Check className="size-3.5" strokeWidth={3} /> : <X className="size-3.5" strokeWidth={3} /> : i + 1}
                </span>
              </li>
            );
          })}
        </ol>

        {/* countdown */}
        <div className="flex items-center gap-3 min-w-[150px]" role="timer" aria-live="off">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[0.7rem] text-ink-text-2 mb-1">
              <span>{t("timeLeft")}</span>
              {paused && <span className="text-[#9fb0ff]">{t("paused")}</span>}
            </div>
            <div className="h-1.5 rounded-full bg-ink-700 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${urgent ? "bg-stamp" : "bg-[#9fb0ff]"}`}
                initial={false}
                animate={{ width: `${pct * 100}%` }}
                transition={{ duration: 0.9, ease: "linear" }}
              />
            </div>
          </div>
          <span
            className={`font-mono tnum text-[1.15rem] font-medium w-[3.2rem] text-right ${
              urgent ? "text-[#ff8a73] motion-safe:animate-pulse" : "text-white"
            }`}
          >
            {Math.floor(game.timeLeft / 60)}:{String(game.timeLeft % 60).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-[0.72rem] text-ink-text-2">{t("score")}</span>
          <motion.span
            key={score}
            initial={{ y: -6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-mono tnum text-[1.15rem] font-medium text-white"
          >
            {score}
          </motion.span>
        </div>

        <div className="ml-auto flex items-center gap-1">
          {game.mode === "shift" && (
            <button
              type="button"
              disabled={game.phase !== "order"}
              onClick={() => {
                sfx.tap();
                reroll();
              }}
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-[0.8rem] text-ink-text-2 hover:text-white hover:bg-white/5 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Shuffle className="size-3.5" strokeWidth={2} aria-hidden />
              {t("reroll")}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (confirmLeave || game.mode === "practice") leave();
              else setConfirmLeave(true);
            }}
            onBlur={() => setConfirmLeave(false)}
            className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-[0.8rem] transition-colors ${
              confirmLeave ? "bg-stamp text-white" : "text-ink-text-2 hover:text-white hover:bg-white/5"
            }`}
          >
            <LogOut className="size-3.5" strokeWidth={2} aria-hidden />
            {confirmLeave ? t("confirmLeave") : t("endShift")}
          </button>
        </div>
      </div>
    </div>
  );
}
