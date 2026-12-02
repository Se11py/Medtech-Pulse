"use client";

import { ArrowDown, ArrowUp, ChevronsDown, ChevronsUp, Minus, TriangleAlert, CircleAlert } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { CONTAINERS } from "@/lib/data/catalog";
import { useT } from "@/lib/hooks";
import type { StringKey } from "@/lib/i18n";
import type { Container, Flag, Severity } from "@/lib/types";

/* ---------- tube cap tag ---------- */

export function TubeIcon({ container, className = "h-5 w-3" }: { container: Container; className?: string }) {
  const cap = CONTAINERS[container].cap;
  if (container === "URINE") {
    return (
      <svg viewBox="0 0 14 20" className={className} aria-hidden>
        <rect x="1.5" y="3" width="11" height="3" rx="1" fill={cap} />
        <path d="M2.5 6h9l-.8 11.2a1.5 1.5 0 0 1-1.5 1.3H4.8a1.5 1.5 0 0 1-1.5-1.3L2.5 6Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3.1 11h7.8l-.4 6a1 1 0 0 1-1 .9H4.5a1 1 0 0 1-1-.9l-.4-6Z" fill={cap} opacity=".45" />
      </svg>
    );
  }
  if (container === "ABG") {
    return (
      <svg viewBox="0 0 14 20" className={className} aria-hidden>
        <rect x="5.5" y="0.5" width="3" height="3" rx=".6" fill="currentColor" opacity=".55" />
        <rect x="3" y="3.5" width="8" height="2.4" rx=".8" fill={cap} />
        <rect x="4" y="6" width="6" height="11" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="4.8" y="11" width="4.4" height="5.4" fill={cap} opacity=".5" />
        <path d="M7 17v2.5" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 12 20" className={className} aria-hidden>
      <rect x="1" y="0.8" width="10" height="4.4" rx="1.2" fill={cap} />
      <path d="M2.2 5.2h7.6v10.6a3.8 3.8 0 0 1-7.6 0V5.2Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function TubeTag({ container, showLabel = true }: { container: Container; showLabel?: boolean }) {
  const { tl } = useT();
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-text-3">
      <TubeIcon container={container} />
      {showLabel && <span>{tl(CONTAINERS[container].label)}</span>}
    </span>
  );
}

/* ---------- result flag ---------- */

const FLAG_META: Record<Flag, { key: StringKey; cls: string; Icon: typeof ArrowUp }> = {
  normal: { key: "fNormal", cls: "text-ok", Icon: Minus },
  low: { key: "fLow", cls: "text-low bg-low-bg", Icon: ArrowDown },
  high: { key: "fHigh", cls: "text-high bg-high-bg", Icon: ArrowUp },
  critLow: { key: "fCritLow", cls: "text-white bg-crit", Icon: ChevronsDown },
  critHigh: { key: "fCritHigh", cls: "text-white bg-crit", Icon: ChevronsUp },
  abnormal: { key: "fAbnormal", cls: "text-high bg-high-bg", Icon: CircleAlert },
  critAbnormal: { key: "fCritAbnormal", cls: "text-white bg-crit", Icon: TriangleAlert },
};

export const isCritical = (f: Flag) => f === "critLow" || f === "critHigh" || f === "critAbnormal";
export const isAbnormal = (f: Flag) => f !== "normal";

export function FlagBadge({ flag, note }: { flag: Flag; note?: string }) {
  const { t } = useT();
  const m = FLAG_META[flag];
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      <span
        className={`inline-flex items-center gap-1 rounded-[4px] px-1.5 py-0.5 text-[0.74rem] font-semibold whitespace-nowrap ${m.cls}`}
      >
        <m.Icon className="size-3.5" strokeWidth={2.4} aria-hidden />
        {t(m.key)}
      </span>
      {note && <span className="text-[0.74rem] text-text-3">{note}</span>}
    </span>
  );
}

export function flagValueClass(flag: Flag) {
  if (isCritical(flag)) return "text-crit font-bold";
  if (flag === "high" || flag === "abnormal") return "text-high font-semibold";
  if (flag === "low") return "text-low font-semibold";
  return "text-text";
}

/* ---------- severity ---------- */

export function SeverityTag({ severity, label }: { severity: Severity; label?: string }) {
  const { t } = useT();
  const map = {
    moderate: { k: "sevModerate" as const, cls: "bg-canary text-[#5c4a00]" },
    high: { k: "sevHigh" as const, cls: "bg-high-bg text-high" },
    critical: { k: "sevCritical" as const, cls: "bg-crit text-white" },
  }[severity];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-[4px] px-2 py-0.5 text-[0.74rem] font-semibold ${map.cls}`}>
      {severity === "critical" && <TriangleAlert className="size-3.5" strokeWidth={2.2} aria-hidden />}
      {t(map.k)}
      {label && <span className="font-normal opacity-90">· {label}</span>}
    </span>
  );
}

/* ---------- buttons ---------- */

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; size?: "md" | "lg" };

export function PrimaryButton({ className = "", size = "md", children, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-pen text-white font-semibold shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_6px_14px_-6px_rgba(36,56,196,0.6)] transition-[background-color,transform,box-shadow] duration-150 hover:bg-pen-hover active:translate-y-px disabled:cursor-not-allowed disabled:bg-rule-strong disabled:shadow-none ${
        size === "lg" ? "h-12 px-6 text-[1rem]" : "h-10 px-4 text-[0.9rem]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className = "", size = "md", children, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-md border border-rule-strong bg-paper-2 text-text font-medium transition-colors duration-150 hover:border-text-3 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 ${
        size === "lg" ? "h-12 px-5 text-[0.98rem]" : "h-10 px-3.5 text-[0.88rem]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({ className = "", children, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center gap-1.5 h-8 px-2 rounded-md text-[0.82rem] font-medium text-text-2 hover:text-pen hover:bg-pen-soft/60 transition-colors disabled:opacity-40 disabled:pointer-events-none ${className}`}
    >
      {children}
    </button>
  );
}
