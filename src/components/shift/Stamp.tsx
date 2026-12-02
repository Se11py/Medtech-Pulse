"use client";

import { motion } from "motion/react";

/** The rubber stamp that lands on the result slip once a call is made. */
export function Stamp({ kind, label, time }: { kind: "critical" | "urgent"; label: string; time: string }) {
  const color = kind === "critical" ? "var(--stamp)" : "#9a5a00";
  return (
    <motion.div
      aria-live="polite"
      initial={{ opacity: 0, scale: 1.9, rotate: -14 }}
      animate={{ opacity: 0.94, scale: 1, rotate: -6 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.32, type: "spring", stiffness: 520, damping: 22, mass: 0.8 }}
      className="pointer-events-none absolute right-4 bottom-0 translate-y-[88%] sm:right-8 z-10 mix-blend-multiply"
      style={{ color }}
    >
      <div
        className="rounded-[6px] px-4 py-2 text-center"
        style={{
          border: `2.5px solid ${color}`,
          boxShadow: `inset 0 0 0 2px var(--paper-2), inset 0 0 0 3.5px ${color}`,
          maskImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='60'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 1.12'/></filter><rect width='120' height='60' filter='url(%23n)'/></svg>\")",
          WebkitMaskImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='60'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 1.12'/></filter><rect width='120' height='60' filter='url(%23n)'/></svg>\")",
        }}
      >
        <div className="text-[1.08rem] font-bold tracking-[0.02em] leading-tight whitespace-nowrap">{label}</div>
        <div className="font-mono text-[0.84rem] font-bold tnum leading-tight">{time} · MT-04</div>
      </div>
    </motion.div>
  );
}
