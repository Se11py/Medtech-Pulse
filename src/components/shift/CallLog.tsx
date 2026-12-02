"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Check, NotebookPen, PhoneCall } from "lucide-react";
import { CASE_BY_ID } from "@/lib/data/cases";
import { useStore, formatClock, type CaseOutcome } from "@/lib/store";
import { useT } from "@/lib/hooks";

export function CallLog({
  outcomes: given,
  compact = false,
  copy = false,
  footer,
}: {
  outcomes?: CaseOutcome[];
  compact?: boolean;
  copy?: boolean;
  footer?: ReactNode;
}) {
  const { t } = useT();
  const live = useStore((s) => s.game?.outcomes);
  const outcomes = given ?? live ?? [];

  return (
    <section className="sheet" aria-labelledby="calllog-head">
      <div className={`sheet-head ${copy ? "bg-pink/55 rounded-t-[6px]" : ""}`}>
        <h2 id="calllog-head" className="text-[0.95rem] font-semibold flex items-center gap-2">
          <NotebookPen className="size-4 text-text-3" strokeWidth={2} aria-hidden />
          {t("callLog")}
        </h2>
        <span className={`text-[0.72rem] text-text-3 ${copy ? "font-medium" : "font-mono"}`}>{copy ? t("logCopy") : "LOG MT-CV/04"}</span>
      </div>
      {outcomes.length === 0 ? (
        <p className="px-4 py-4 text-[0.86rem] text-text-3">{t("callLogEmpty")}</p>
      ) : (
        <ol
          className="divide-y divide-rule/80"
          style={{
            backgroundImage: "linear-gradient(to right, transparent 4.75rem, rgba(200,54,31,.28) 4.75rem, rgba(200,54,31,.28) calc(4.75rem + 1px), transparent calc(4.75rem + 1px))",
          }}
        >
          {outcomes.map((o, i) => (
            <LogRow key={`${o.caseId}-${i}`} o={o} animate={!given && i === outcomes.length - 1} compact={compact} />
          ))}
        </ol>
      )}
      {footer}
    </section>
  );
}

function LogRow({ o, animate, compact }: { o: CaseOutcome; animate: boolean; compact: boolean }) {
  const { t, tl } = useT();
  const c = CASE_BY_ID[o.caseId];
  const called = o.correct;
  const status = o.choiceIdx === null ? t("logTimeout") : called ? null : t("logWrong");

  return (
    <li className={`grid grid-cols-[4.75rem_1fr] items-baseline ${compact ? "text-[0.84rem]" : "text-[0.9rem]"}`}>
      <span className="pl-4 py-2.5 font-mono tnum text-text-2">{formatClock(o.clock)}</span>
      <div className="pl-4 pr-4 py-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-[0.72rem] text-text-3 tracking-wide">{c.code}</span>
        <motion.span
          initial={animate ? { clipPath: "inset(0 100% 0 0)" } : false}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ delay: animate ? 0.55 : 0, duration: 0.9, ease: [0.45, 0, 0.2, 1] }}
          className={`font-hand text-[1.05rem] leading-tight ${called ? "text-ballpoint" : "text-ballpoint/70 line-through decoration-stamp decoration-2"}`}
        >
          {c.call.analytes.join(", ")}
          {called && (
            <>
              {" "}
              <span className="text-text-2">
                → {tl(c.call.recipient)}
              </span>
            </>
          )}
        </motion.span>
        <span className="ml-auto flex items-center gap-2">
          {called ? (
            <>
              <span className="inline-flex items-center gap-1 text-[0.74rem] text-ok font-semibold">
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
                {t("readBack")}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[0.7rem] font-bold ${
                  c.call.kind === "critical" ? "bg-crit text-white" : "bg-high-bg text-high"
                }`}
              >
                <PhoneCall className="size-3" strokeWidth={2.4} aria-hidden />
                {c.call.kind === "critical" ? "CRITICAL" : "URGENT"}
              </span>
            </>
          ) : (
            <span className="rounded px-1.5 py-0.5 text-[0.72rem] font-bold text-stamp border border-stamp/60">{status}</span>
          )}
        </span>
      </div>
    </li>
  );
}
