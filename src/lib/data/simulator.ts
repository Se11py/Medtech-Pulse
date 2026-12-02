import type { L } from "../types";

export type SimKey = "hb" | "wbc" | "plt" | "fbs" | "cr" | "k" | "inr";
export type SimValues = Record<SimKey, number>;
export type SimFlag = "normal" | "low" | "high" | "critLow" | "critHigh";

export interface SimParam {
  key: SimKey;
  abbr: string;
  name: L;
  unit: string;
  min: number;
  max: number;
  step: number;
  decimals: number;
  refLow: number;
  refHigh: number;
  critLow?: number;
  critHigh?: number;
}

export const SIM_PARAMS: SimParam[] = [
  { key: "hb", abbr: "Hb", name: { th: "ฮีโมโกลบิน", en: "Hemoglobin" }, unit: "g/dL", min: 4, max: 19, step: 0.1, decimals: 1, refLow: 12, refHigh: 16, critLow: 7 },
  { key: "wbc", abbr: "WBC", name: { th: "เม็ดเลือดขาว", en: "White cells" }, unit: "×10³/µL", min: 1, max: 28, step: 0.1, decimals: 1, refLow: 4.5, refHigh: 11, critLow: 2.5, critHigh: 20 },
  { key: "plt", abbr: "Plt", name: { th: "เกล็ดเลือด", en: "Platelets" }, unit: "×10³/µL", min: 10, max: 600, step: 5, decimals: 0, refLow: 150, refHigh: 450, critLow: 50 },
  { key: "fbs", abbr: "FBS", name: { th: "น้ำตาลในเลือด", en: "Fasting glucose" }, unit: "mg/dL", min: 40, max: 500, step: 1, decimals: 0, refLow: 70, refHigh: 99, critLow: 55, critHigh: 300 },
  { key: "cr", abbr: "Cr", name: { th: "ครีเอตินิน", en: "Creatinine" }, unit: "mg/dL", min: 0.4, max: 6, step: 0.1, decimals: 1, refLow: 0.6, refHigh: 1.2, critHigh: 3 },
  { key: "k", abbr: "K⁺", name: { th: "โพแทสเซียม", en: "Potassium" }, unit: "mmol/L", min: 2, max: 7.5, step: 0.1, decimals: 1, refLow: 3.5, refHigh: 5.1, critLow: 2.8, critHigh: 6 },
  { key: "inr", abbr: "INR", name: { th: "ค่าการแข็งตัวของเลือด", en: "Clotting ratio" }, unit: "", min: 0.7, max: 5, step: 0.1, decimals: 1, refLow: 0.8, refHigh: 1.2, critHigh: 3 },
];

export function classify(p: SimParam, v: number): SimFlag {
  if (p.critLow !== undefined && v <= p.critLow) return "critLow";
  if (p.critHigh !== undefined && v >= p.critHigh) return "critHigh";
  if (v < p.refLow) return "low";
  if (v > p.refHigh) return "high";
  return "normal";
}

export const PRESETS: { id: string; name: L; values: SimValues }[] = [
  { id: "normal", name: { th: "ค่าปกติ", en: "Normal" }, values: { hb: 13.8, wbc: 7.2, plt: 260, fbs: 88, cr: 0.9, k: 4.2, inr: 1.0 } },
  { id: "anemia", name: { th: "ภาวะซีด", en: "Anemia" }, values: { hb: 7.6, wbc: 6.4, plt: 245, fbs: 92, cr: 0.8, k: 4.1, inr: 1.0 } },
  { id: "infection", name: { th: "ติดเชื้อ", en: "Infection" }, values: { hb: 13.2, wbc: 18.5, plt: 310, fbs: 104, cr: 1.1, k: 4.3, inr: 1.2 } },
  { id: "dka", name: { th: "น้ำตาลสูงจัด", en: "Hyperglycemia" }, values: { hb: 14.5, wbc: 12.0, plt: 280, fbs: 430, cr: 1.9, k: 4.7, inr: 1.1 } },
  { id: "hemorrhage", name: { th: "เสียเลือด", en: "Hemorrhage" }, values: { hb: 5.8, wbc: 11.2, plt: 22, fbs: 96, cr: 1.4, k: 4.5, inr: 1.8 } },
  { id: "hyperk", name: { th: "K⁺ สูงวิกฤต", en: "Hyperkalemia" }, values: { hb: 10.2, wbc: 8.1, plt: 220, fbs: 98, cr: 5.1, k: 6.5, inr: 1.1 } },
  { id: "coag", name: { th: "เลือดไม่แข็งตัว", en: "Coagulopathy" }, values: { hb: 8.9, wbc: 9.5, plt: 88, fbs: 90, cr: 1.2, k: 4.0, inr: 3.4 } },
];

/** Follow-up suggestions keyed by parameter and direction. */
export const FOLLOW_UPS: Partial<Record<`${SimKey}:${"low" | "high"}`, string>> = {
  "hb:low": "CBC · Reticulocyte · Peripheral smear",
  "wbc:high": "WBC differential · UA · Blood gas & lactate",
  "wbc:low": "WBC differential · Peripheral smear",
  "plt:low": "Platelet & smear · PT/INR & aPTT",
  "fbs:high": "UA (ketone) · HbA1c · Electrolytes",
  "fbs:low": "Repeat glucose · Insulin/C-peptide",
  "cr:high": "Creatinine & BUN · Electrolytes · UA",
  "k:high": "Repeat K⁺ (rule out hemolysis) · Creatinine & BUN · ECG",
  "k:low": "Electrolytes · Mg²⁺ · Blood gas",
  "inr:high": "PT/INR & aPTT · Bilirubin & LFT",
};
