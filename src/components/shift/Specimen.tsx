"use client";

import type { L, SpecimenLook } from "@/lib/types";

const LOOKS: Record<SpecimenLook, { kind: "tube" | "cup" | "syringe"; cap: string; fill: string; level: number; turbid?: boolean; label: L }> = {
  "blood-normal": { kind: "tube", cap: "var(--cap-edta)", fill: "#8f1d1d", level: 0.72, label: { th: "เลือดครบส่วน EDTA สีปกติ", en: "EDTA whole blood, normal colour" } },
  "blood-thin": { kind: "tube", cap: "var(--cap-edta)", fill: "#c0574e", level: 0.6, label: { th: "เลือดสีจางผิดปกติ", en: "Whole blood, visibly thin and pale" } },
  "blood-icteric": { kind: "tube", cap: "var(--cap-sst)", fill: "#d9a312", level: 0.66, label: { th: "ซีรั่มสีเหลืองเข้ม (icteric)", en: "Serum deep yellow (icteric)" } },
  "serum-lipemic": { kind: "tube", cap: "var(--cap-sst)", fill: "#efe2c2", level: 0.66, turbid: true, label: { th: "ซีรั่มขุ่นขาว (lipemic)", en: "Serum milky (lipemic)" } },
  "urine-turbid": { kind: "cup", cap: "var(--cap-urine)", fill: "#c78a1f", level: 0.62, turbid: true, label: { th: "ปัสสาวะขุ่นเข้ม 3+", en: "Urine dark and turbid 3+" } },
  "urine-ketone": { kind: "cup", cap: "var(--cap-urine)", fill: "#e8c75a", level: 0.7, label: { th: "ปัสสาวะสีเหลืองใส ปริมาณมาก", en: "Urine pale and clear, large volume" } },
  "urine-tea": { kind: "cup", cap: "var(--cap-urine)", fill: "#6e2a14", level: 0.55, label: { th: "ปัสสาวะสีน้ำชาเข้ม", en: "Urine dark, tea-coloured" } },
  "urine-scant": { kind: "cup", cap: "var(--cap-urine)", fill: "#b9791c", level: 0.18, label: { th: "ปัสสาวะน้อยมาก สีเข้ม", en: "Urine scant and concentrated" } },
  "abg-syringe": { kind: "syringe", cap: "var(--cap-abg)", fill: "#b3261e", level: 0.5, label: { th: "เลือดแดง ABG ส่งทันทีบนน้ำแข็ง", en: "Arterial sample, sent on ice" } },
};

export function Specimen({ look, locale }: { look: SpecimenLook; locale: "th" | "en" }) {
  const s = LOOKS[look];
  return (
    <figure className="flex items-center gap-3">
      <svg viewBox="0 0 40 72" className="h-16 w-9 shrink-0" aria-hidden>
        <defs>
          <pattern id={`turb-${look}`} width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".7" fill="#fff" opacity=".45" />
            <circle cx="3" cy="3" r=".5" fill="#fff" opacity=".3" />
          </pattern>
        </defs>
        {s.kind === "tube" && (
          <>
            <rect x="9" y="2" width="22" height="10" rx="2.5" fill={s.cap} />
            <clipPath id={`tube-${look}`}>
              <path d="M11 12h18v46a9 9 0 0 1-18 0V12Z" />
            </clipPath>
            <g clipPath={`url(#tube-${look})`}>
              <rect x="11" y={12 + 55 * (1 - s.level)} width="18" height="60" fill={s.fill} />
              {s.turbid && <rect x="11" y={12 + 55 * (1 - s.level)} width="18" height="60" fill={`url(#turb-${look})`} />}
            </g>
            <path d="M11 12h18v46a9 9 0 0 1-18 0V12Z" fill="none" stroke="#3f4864" strokeWidth="1.4" />
            <rect x="13" y="20" width="14" height="16" fill="#fff" opacity=".85" stroke="#3f4864" strokeWidth=".6" />
            <path d="M15 24h10M15 27h6M15 30h8" stroke="#3f4864" strokeWidth=".6" />
          </>
        )}
        {s.kind === "cup" && (
          <>
            <rect x="5" y="10" width="30" height="7" rx="2" fill={s.cap} />
            <clipPath id={`cup-${look}`}>
              <path d="M7 17h26l-2.4 46a4 4 0 0 1-4 3.8H13.4a4 4 0 0 1-4-3.8L7 17Z" />
            </clipPath>
            <g clipPath={`url(#cup-${look})`}>
              <rect x="0" y={17 + 50 * (1 - s.level)} width="40" height="60" fill={s.fill} opacity=".9" />
              {s.turbid && <rect x="0" y={17 + 50 * (1 - s.level)} width="40" height="60" fill={`url(#turb-${look})`} />}
            </g>
            <path d="M7 17h26l-2.4 46a4 4 0 0 1-4 3.8H13.4a4 4 0 0 1-4-3.8L7 17Z" fill="none" stroke="#3f4864" strokeWidth="1.4" />
          </>
        )}
        {s.kind === "syringe" && (
          <>
            <rect x="17" y="2" width="6" height="8" rx="1" fill="#8f9b92" />
            <rect x="12" y="10" width="16" height="4" rx="1.4" fill={s.cap} />
            <rect x="14" y="14" width="12" height="44" rx="2" fill="none" stroke="#3f4864" strokeWidth="1.4" />
            <rect x="15.2" y={14 + 43 * (1 - s.level)} width="9.6" height={43 * s.level} fill={s.fill} />
            <path d="M20 58v12" stroke="#3f4864" strokeWidth="1.4" />
          </>
        )}
      </svg>
      <figcaption className="text-[0.84rem] text-text-2 leading-snug">{s.label[locale]}</figcaption>
    </figure>
  );
}
