export type Locale = "th" | "en";
export type L = { th: string; en: string };

export type TestId =
  | "CBC"
  | "PLT_SMEAR"
  | "UA"
  | "GLUCOSE_HBA1C"
  | "RENAL_PANEL"
  | "ELECTROLYTES"
  | "COAG_PANEL"
  | "GAS_LACTATE"
  | "LFT_BILIRUBIN"
  | "PANCREAS_ENZYME";

/** Container a panel is collected in. Drives the tube-cap colour tag. */
export type Container = "EDTA" | "CITRATE" | "NAF" | "SST" | "LIHEP" | "ABG" | "URINE";

export type Flag = "normal" | "low" | "high" | "critLow" | "critHigh" | "abnormal" | "critAbnormal";

export interface LabRow {
  abbr: string;
  meaning: L;
  value: string;
  ref: string;
  flag: Flag;
  /** Optional extra qualifier shown beside the flag, e.g. "confirmed on smear". */
  note?: L;
}

export type Severity = "moderate" | "high" | "critical";

export type BodyMark =
  | "petechiae-arms"
  | "flushed-face"
  | "pale-face"
  | "right-flank"
  | "deep-breathing"
  | "confusion"
  | "ecchymosis"
  | "bleeding"
  | "heart"
  | "rigors"
  | "catheter"
  | "kidneys"
  | "ankle-edema"
  | "icteric-eyes"
  | "liver"
  | "gum-bleed"
  | "lungs"
  | "epigastric";

export type Skin = "normal" | "pale" | "flushed" | "jaundiced" | "deep-jaundice" | "ashen";

export type SpecimenLook =
  | "blood-normal"
  | "blood-thin"
  | "urine-turbid"
  | "urine-ketone"
  | "blood-icteric"
  | "urine-tea"
  | "urine-scant"
  | "abg-syringe"
  | "serum-lipemic";

export interface Hotspot {
  id: string;
  /** Pin position on the 200×320 body map. */
  x: number;
  y: number;
  label: L;
  detail: L;
}

export interface Vitals {
  t: number; // °C
  hr: number;
  bp: string;
  rr: number;
  spo2: number;
  rhythm?: "sinus" | "tachy" | "peaked-t";
}

export interface Choice {
  text: L;
  correct: boolean;
  explanation: L;
}

export interface ClinicalCase {
  id: number;
  code: string; // short handle shown in the case bank
  specimenId: string;
  severity: Severity;
  condition: L; // short diagnosis watch label
  title: L;
  patient: { sex: "F" | "M"; age: number; ward: L };
  symptoms: L;
  skin: Skin;
  marks: BodyMark[];
  specimen: SpecimenLook;
  vitals: Vitals;
  hotspots: Hotspot[];
  recommendedTests: TestId[];
  results: Record<TestId, LabRow[]>;
  choices: Choice[];
  /** What gets written into the call log when the right call is made. */
  call: { kind: "critical" | "urgent"; recipient: L; analytes: string[] };
}
