"use client";

import { Check, ChevronUp, ChevronsUp, TriangleAlert } from "lucide-react";
import { CASES } from "@/lib/data/cases";
import { PANEL_BY_ID } from "@/lib/data/catalog";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import { TubeIcon } from "../ui/bits";

const SEV = {
  moderate: { Icon: ChevronUp, cls: "text-[#8a7000]" },
  high: { Icon: ChevronsUp, cls: "text-high" },
  critical: { Icon: TriangleAlert, cls: "text-crit" },
};

export function CaseBank() {
  const { t, tl } = useT();
  const seen = useStore((s) => s.seen);
  const startPractice = useStore((s) => s.startPractice);

  return (
    <section className="sheet" aria-labelledby="bank-head">
      <div className="sheet-head">
        <h2 id="bank-head" className="text-[0.95rem] font-semibold">
          {t("caseBank")} <span className="text-text-3 font-normal tnum">· {CASES.length}</span>
        </h2>
        <span className="text-[0.76rem] text-text-3">{t("caseBankHint")}</span>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-px bg-rule rounded-b-[6px] overflow-hidden">
        {CASES.map((c) => {
          const isSeen = seen.includes(c.id);
          const containers = Array.from(new Set(c.recommendedTests.map((id) => PANEL_BY_ID[id].container)));
          return (
            <li key={c.id} className="bg-paper-2">
              <button
                type="button"
                onClick={() => {
                  sfx.analyzerStart();
                  startPractice(c.id);
                }}
                className="group w-full h-full text-left px-3.5 py-3 hover:bg-pen-soft/50 transition-colors"
                aria-label={`${t("practice")}: ${tl(c.condition)}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    {(() => {
                      const S = SEV[c.severity];
                      return <S.Icon className={`size-3.5 ${S.cls}`} strokeWidth={2.6} aria-label={c.severity} />;
                    })()}
                    <span
                      className={`font-mono text-[0.74rem] font-medium tracking-wide ${
                        isSeen ? "text-text-3 line-through decoration-ballpoint/70 decoration-[1.5px]" : "text-text-2"
                      }`}
                    >
                      {String(c.id).padStart(2, "0")} {c.code}
                    </span>
                  </span>
                  <span className="flex items-center gap-0.5 text-text-3">
                    {containers.map((k) => (
                      <TubeIcon key={k} container={k} className="h-5 w-3" />
                    ))}
                  </span>
                </div>
                <div className="mt-1.5 text-[0.86rem] font-medium leading-snug text-text group-hover:text-pen">{tl(c.condition)}</div>
                {isSeen && (
                  <div className="mt-0.5 inline-flex items-center gap-1 font-hand text-[0.8rem] text-ballpoint/80">
                    <Check className="size-3.5" strokeWidth={2.4} aria-hidden />
                    {t("seen")}
                  </div>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
