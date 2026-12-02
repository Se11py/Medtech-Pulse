"use client";

import { useState } from "react";
import { useStore, gradeFor } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { GhostButton } from "../ui/bits";

export function History() {
  const { t, locale } = useT();
  const history = useStore((s) => s.history);
  const clearHistory = useStore((s) => s.clearHistory);
  const [confirm, setConfirm] = useState(false);

  const best = history.reduce<number | null>((b, h) => {
    const pct = Math.round((h.score / h.max) * 100);
    return b === null || pct > b ? pct : b;
  }, null);

  const dateFmt = new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="sheet" aria-labelledby="hist-head">
      <div className="sheet-head">
        <h2 id="hist-head" className="text-[0.95rem] font-semibold">
          {t("history")}
        </h2>
        {best !== null && (
          <span className="text-[0.78rem] text-text-3">
            {t("best")} <span className="font-mono font-semibold text-text tnum">{best}%</span>
          </span>
        )}
      </div>
      {history.length === 0 ? (
        <p className="px-4 py-5 text-[0.88rem] text-text-3">{t("historyEmpty")}</p>
      ) : (
        <>
          <div className="max-h-[260px] overflow-y-auto">
            <table className="w-full text-[0.84rem]">
              <thead className="sticky top-0 bg-paper-2 text-text-3 text-[0.72rem]">
                <tr className="border-b border-rule">
                  <th scope="col" className="text-left font-medium px-4 py-2">
                    {locale === "th" ? "วันที่" : "Date"}
                  </th>
                  <th scope="col" className="text-right font-medium px-2 py-2">
                    {t("score")}
                  </th>
                  <th scope="col" className="text-right font-medium px-2 py-2">
                    {t("correctCalls")}
                  </th>
                  <th scope="col" className="text-left font-medium px-4 py-2">
                    {t("grade")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => {
                  const pct = Math.round((h.score / h.max) * 100);
                  return (
                    <tr key={h.id} className="border-b border-rule/70 last:border-0">
                      <td className="px-4 py-2 text-text-2 whitespace-nowrap">{dateFmt.format(h.at)}</td>
                      <td className="px-2 py-2 text-right font-mono tnum">
                        {h.score}
                        <span className="text-text-3">/{h.max}</span>
                      </td>
                      <td className="px-2 py-2 text-right font-mono tnum">
                        {h.correct}/{h.cases}
                      </td>
                      <td className="px-4 py-2 font-medium text-text-2 whitespace-nowrap">{t(gradeFor(pct))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end px-2 py-1.5 border-t border-rule">
            <GhostButton
              onClick={() => {
                if (confirm) {
                  clearHistory();
                  setConfirm(false);
                } else setConfirm(true);
              }}
              onBlur={() => setConfirm(false)}
              className={confirm ? "!text-crit" : ""}
            >
              {confirm ? t("confirmClear") : t("clearHistory")}
            </GhostButton>
          </div>
        </>
      )}
    </section>
  );
}
