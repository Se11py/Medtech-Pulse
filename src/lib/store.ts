"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CASES, CASE_BY_ID } from "./data/cases";
import type { RoleId } from "./data/reference";
import type { Locale, TestId } from "./types";

export const CASE_TIME = 75;
export const CASES_PER_SHIFT = 5;
const SHIFT_START_MIN = 23 * 60 + 30;
const CASE_SPACING_MIN = 85;

export type View = "checkin" | "shift" | "report" | "sim";
export type Phase = "order" | "analyzing" | "decide" | "done";
export type OrderTier = "full" | "partial" | "miss";

export interface CaseOutcome {
  caseId: number;
  ordered: TestId[];
  orderTier: OrderTier;
  orderPts: number;
  choiceIdx: number | null; // null = timed out
  correct: boolean;
  callPts: number;
  speedPts: number;
  total: number;
  clock: number; // minutes since 00:00 of the shift start day
}

export interface ShiftRecord {
  id: string;
  at: number; // epoch ms
  name: string;
  roleId: RoleId;
  score: number;
  max: number;
  correct: number;
  cases: number;
  criticalCalled: number;
  outcomes: { caseId: number; correct: boolean; total: number }[];
}

interface Game {
  mode: "shift" | "practice";
  caseIds: number[];
  index: number;
  phase: Phase;
  ordered: TestId[];
  timeLeft: number;
  outcomes: CaseOutcome[];
}

interface State {
  // persisted
  locale: Locale;
  muted: boolean;
  name: string;
  roleId: RoleId;
  history: ShiftRecord[];
  seen: number[];
  // session
  view: View;
  lastNonSimView: Exclude<View, "sim">;
  game: Game | null;
  glossaryOpen: boolean;
  glossaryQuery: string;

  setLocale: (l: Locale) => void;
  toggleMute: () => void;
  setName: (n: string) => void;
  setRole: (r: RoleId) => void;
  setView: (v: View) => void;
  openGlossary: (q?: string) => void;
  closeGlossary: () => void;
  setGlossaryQuery: (q: string) => void;
  clearHistory: () => void;

  startShift: () => void;
  startPractice: (caseId: number) => void;
  toggleOrder: (id: TestId) => void;
  runAnalysis: () => boolean;
  finishAnalysis: () => void;
  choose: (idx: number) => void;
  tick: () => void;
  nextCase: () => void;
  reroll: () => void;
  leaveShift: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Draw a shift, favouring cases the player hasn't seen yet. */
function drawShift(seen: number[]): number[] {
  const unseen = shuffle(CASES.filter((c) => !seen.includes(c.id)).map((c) => c.id));
  const rest = shuffle(CASES.filter((c) => seen.includes(c.id)).map((c) => c.id));
  return [...unseen, ...rest].slice(0, CASES_PER_SHIFT);
}

export function gradeOrder(caseId: number, ordered: TestId[]): { tier: OrderTier; pts: number } {
  const rec = CASE_BY_ID[caseId].recommendedTests;
  const hits = rec.filter((id) => ordered.includes(id)).length;
  if (hits === rec.length && ordered.length <= rec.length + 1) return { tier: "full", pts: 20 };
  if (hits > 0) return { tier: "partial", pts: 10 };
  return { tier: "miss", pts: 5 };
}

export function shiftClock(index: number, timeLeft: number): number {
  return SHIFT_START_MIN + index * CASE_SPACING_MIN + (CASE_TIME - timeLeft);
}

export function formatClock(mins: number): string {
  const m = ((Math.floor(mins) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export function gradeFor(pct: number): "gradeA" | "gradeB1" | "gradeB" | "gradeC" {
  if (pct >= 80) return "gradeA";
  if (pct >= 65) return "gradeB1";
  if (pct >= 50) return "gradeB";
  return "gradeC";
}

function newGame(mode: Game["mode"], caseIds: number[]): Game {
  return { mode, caseIds, index: 0, phase: "order", ordered: [], timeLeft: CASE_TIME, outcomes: [] };
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      locale: "th",
      muted: false,
      name: "",
      roleId: "night-mt",
      history: [],
      seen: [],
      view: "checkin",
      lastNonSimView: "checkin",
      game: null,
      glossaryOpen: false,
      glossaryQuery: "",

      setLocale: (locale) => set({ locale }),
      toggleMute: () => set((s) => ({ muted: !s.muted })),
      setName: (name) => set({ name }),
      setRole: (roleId) => set({ roleId }),
      setView: (view) =>
        set((s) => ({
          view,
          lastNonSimView: view === "sim" ? s.lastNonSimView : view,
        })),
      openGlossary: (q) => set({ glossaryOpen: true, glossaryQuery: q ?? "" }),
      closeGlossary: () => set({ glossaryOpen: false }),
      setGlossaryQuery: (glossaryQuery) => set({ glossaryQuery }),
      clearHistory: () => set({ history: [], seen: [] }),

      startShift: () => {
        const ids = drawShift(get().seen);
        set({ game: newGame("shift", ids), view: "shift", lastNonSimView: "shift" });
      },
      startPractice: (caseId) => set({ game: newGame("practice", [caseId]), view: "shift", lastNonSimView: "shift" }),

      toggleOrder: (id) =>
        set((s) => {
          if (!s.game || s.game.phase !== "order") return s;
          const has = s.game.ordered.includes(id);
          return { game: { ...s.game, ordered: has ? s.game.ordered.filter((x) => x !== id) : [...s.game.ordered, id] } };
        }),

      runAnalysis: () => {
        const g = get().game;
        if (!g || g.phase !== "order" || g.ordered.length === 0) return false;
        set({ game: { ...g, phase: "analyzing" } });
        return true;
      },
      finishAnalysis: () =>
        set((s) => (s.game && s.game.phase === "analyzing" ? { game: { ...s.game, phase: "decide" } } : s)),

      choose: (idx) => {
        const s = get();
        const g = s.game;
        if (!g || g.phase !== "decide") return;
        const c = CASE_BY_ID[g.caseIds[g.index]];
        const correct = Boolean(c.choices[idx]?.correct);
        const { tier, pts } = gradeOrder(c.id, g.ordered);
        const speedPts = correct ? Math.max(0, Math.round(g.timeLeft * 0.25)) : 0;
        const callPts = correct ? 60 : 10;
        const outcome: CaseOutcome = {
          caseId: c.id,
          ordered: g.ordered,
          orderTier: tier,
          orderPts: pts,
          choiceIdx: idx,
          correct,
          callPts,
          speedPts,
          total: pts + callPts + speedPts,
          clock: shiftClock(g.index, g.timeLeft),
        };
        set({
          game: { ...g, phase: "done", outcomes: [...g.outcomes, outcome] },
          seen: s.seen.includes(c.id) ? s.seen : [...s.seen, c.id],
        });
      },

      tick: () => {
        const s = get();
        const g = s.game;
        if (!g || s.view !== "shift" || (g.phase !== "order" && g.phase !== "decide")) return;
        const timeLeft = g.timeLeft - 1;
        if (timeLeft > 0) {
          set({ game: { ...g, timeLeft } });
          return;
        }
        // time expired
        const c = CASE_BY_ID[g.caseIds[g.index]];
        const outcome: CaseOutcome = {
          caseId: c.id,
          ordered: g.ordered,
          orderTier: g.phase === "decide" ? gradeOrder(c.id, g.ordered).tier : "miss",
          orderPts: 0,
          choiceIdx: null,
          correct: false,
          callPts: 20,
          speedPts: 0,
          total: 20,
          clock: shiftClock(g.index, 0),
        };
        set({
          game: { ...g, timeLeft: 0, phase: "done", outcomes: [...g.outcomes, outcome] },
          seen: s.seen.includes(c.id) ? s.seen : [...s.seen, c.id],
        });
      },

      nextCase: () => {
        const s = get();
        const g = s.game;
        if (!g || g.phase !== "done") return;
        if (g.index + 1 < g.caseIds.length) {
          set({ game: { ...g, index: g.index + 1, phase: "order", ordered: [], timeLeft: CASE_TIME } });
          return;
        }
        // shift complete
        if (g.mode === "shift") {
          const score = g.outcomes.reduce((a, o) => a + o.total, 0);
          const record: ShiftRecord = {
            id: `${Date.now()}`,
            at: Date.now(),
            name: s.name.trim() || "—",
            roleId: s.roleId,
            score,
            max: g.outcomes.length * 100,
            correct: g.outcomes.filter((o) => o.correct).length,
            cases: g.outcomes.length,
            criticalCalled: g.outcomes.filter((o) => o.correct && CASE_BY_ID[o.caseId].call.kind === "critical").length,
            outcomes: g.outcomes.map((o) => ({ caseId: o.caseId, correct: o.correct, total: o.total })),
          };
          set({ history: [record, ...s.history].slice(0, 30), view: "report", lastNonSimView: "report" });
        } else {
          set({ view: "report", lastNonSimView: "report" });
        }
      },

      reroll: () => {
        const g = get().game;
        if (!g || g.phase !== "order" || g.mode !== "shift") return;
        const pool = CASES.map((c) => c.id).filter((id) => !g.caseIds.includes(id));
        if (pool.length === 0) return;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const caseIds = g.caseIds.slice();
        caseIds[g.index] = pick;
        set({ game: { ...g, caseIds, ordered: [], timeLeft: CASE_TIME } });
      },

      leaveShift: () => set({ game: null, view: "checkin", lastNonSimView: "checkin" }),
    }),
    {
      name: "medtech-pulse",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        locale: s.locale,
        muted: s.muted,
        name: s.name,
        roleId: s.roleId,
        history: s.history,
        seen: s.seen,
      }),
    },
  ),
);
