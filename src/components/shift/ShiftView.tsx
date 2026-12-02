"use client";

import { useEffect } from "react";
import { CASE_BY_ID } from "@/lib/data/cases";
import { useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { ShiftBar } from "./ShiftBar";
import { PatientPanel } from "./PatientPanel";
import { Workflow } from "./Workflow";
import { CallLog } from "./CallLog";

export function ShiftView() {
  const game = useStore((s) => s.game);
  const tick = useStore((s) => s.tick);
  const setView = useStore((s) => s.setView);

  useEffect(() => {
    const id = window.setInterval(() => {
      tick();
      const g = useStore.getState().game;
      if (g && (g.phase === "order" || g.phase === "decide") && g.timeLeft <= 10 && g.timeLeft > 0) sfx.tickUrgent();
    }, 1000);
    return () => window.clearInterval(id);
  }, [tick]);

  useEffect(() => {
    if (!game) setView("checkin");
  }, [game, setView]);

  if (!game) return null;
  const c = CASE_BY_ID[game.caseIds[game.index]];

  return (
    <div className="pb-14">
      <ShiftBar />
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start">
        <PatientPanel key={`p-${c.id}-${game.index}`} c={c} />
        <Workflow key={`w-${c.id}-${game.index}`} c={c} />
      </div>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-6">
        <CallLog />
      </div>
    </div>
  );
}
