import type { Container, L, TestId } from "../types";

export interface Panel {
  id: TestId;
  short: string;
  title: L;
  subtitle: L;
  container: Container;
}

export const PANELS: Panel[] = [
  {
    id: "CBC",
    short: "CBC",
    title: { th: "CBC", en: "CBC" },
    subtitle: { th: "Hb, Hct, WBC และเม็ดเลือดแดงเบื้องต้น", en: "Hb, Hct, WBC and basic red-cell indices" },
    container: "EDTA",
  },
  {
    id: "PLT_SMEAR",
    short: "Plt/Smear",
    title: { th: "Platelet & Smear", en: "Platelet & Smear" },
    subtitle: { th: "นับเกล็ดเลือดและสเมียร์ยืนยันรูปร่าง", en: "Platelet count, smear confirms morphology" },
    container: "EDTA",
  },
  {
    id: "UA",
    short: "UA",
    title: { th: "UA ตรวจปัสสาวะ", en: "Urinalysis" },
    subtitle: { th: "WBC, คีโตน, บิลิรูบิน และตะกอน", en: "WBC, ketone, bilirubin and sediment" },
    container: "URINE",
  },
  {
    id: "GLUCOSE_HBA1C",
    short: "Glu/A1c",
    title: { th: "Glucose & HbA1c", en: "Glucose & HbA1c" },
    subtitle: { th: "น้ำตาลในเลือดและน้ำตาลสะสม", en: "Blood glucose and 3-month average" },
    container: "NAF",
  },
  {
    id: "RENAL_PANEL",
    short: "Cr/BUN",
    title: { th: "Creatinine & BUN", en: "Creatinine & BUN" },
    subtitle: { th: "การทำงานของไตและภาวะขาดน้ำ", en: "Kidney function and hydration" },
    container: "SST",
  },
  {
    id: "ELECTROLYTES",
    short: "K⁺/Na⁺",
    title: { th: "Electrolytes", en: "Electrolytes" },
    subtitle: { th: "โพแทสเซียมและโซเดียมในเลือด", en: "Serum potassium and sodium" },
    container: "LIHEP",
  },
  {
    id: "COAG_PANEL",
    short: "PT/INR",
    title: { th: "PT / INR & aPTT", en: "PT / INR & aPTT" },
    subtitle: { th: "เวลาการแข็งตัวของเลือด", en: "Clotting times and bleeding risk" },
    container: "CITRATE",
  },
  {
    id: "GAS_LACTATE",
    short: "Gas/Lac",
    title: { th: "Blood Gas & Lactate", en: "Blood Gas & Lactate" },
    subtitle: { th: "กรด-ด่าง ออกซิเจน และแลคเตต", en: "Acid–base, oxygen and lactate" },
    container: "ABG",
  },
  {
    id: "LFT_BILIRUBIN",
    short: "LFT",
    title: { th: "Bilirubin & LFT", en: "Bilirubin & LFT" },
    subtitle: { th: "บิลิรูบินและเอนไซม์ตับ AST/ALT", en: "Bilirubin and liver enzymes AST/ALT" },
    container: "SST",
  },
  {
    id: "PANCREAS_ENZYME",
    short: "Lipase",
    title: { th: "Amylase & Lipase", en: "Amylase & Lipase" },
    subtitle: { th: "เอนไซม์ตับอ่อน", en: "Pancreatic enzymes" },
    container: "SST",
  },
];

export const PANEL_BY_ID = Object.fromEntries(PANELS.map((p) => [p.id, p])) as Record<TestId, Panel>;

export const CONTAINERS: Record<Container, { cap: string; label: L }> = {
  EDTA: { cap: "var(--cap-edta)", label: { th: "EDTA จุกม่วง", en: "EDTA · lavender" } },
  CITRATE: { cap: "var(--cap-citrate)", label: { th: "Citrate จุกฟ้า", en: "Citrate · light blue" } },
  NAF: { cap: "var(--cap-naf)", label: { th: "NaF จุกเทา", en: "Fluoride · grey" } },
  SST: { cap: "var(--cap-sst)", label: { th: "SST จุกทอง", en: "SST · gold" } },
  LIHEP: { cap: "var(--cap-lihep)", label: { th: "Li-Hep จุกเขียว", en: "Li-heparin · green" } },
  ABG: { cap: "var(--cap-abg)", label: { th: "ABG Syringe", en: "ABG syringe" } },
  URINE: { cap: "var(--cap-urine)", label: { th: "กระปุกปัสสาวะ", en: "Urine cup" } },
};
