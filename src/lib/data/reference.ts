import type { L } from "../types";

export interface GlossaryItem {
  code: string;
  full: string;
  desc: L;
  /** Abbreviations in result rows that should open this entry. */
  match: string[];
}

export const GLOSSARY: GlossaryItem[] = [
  {
    code: "CBC",
    full: "Complete Blood Count",
    match: ["CBC"],
    desc: {
      th: "ตรวจความสมบูรณ์ของเม็ดเลือด (เม็ดเลือดแดง เม็ดเลือดขาว เกล็ดเลือด) เพื่อประเมินภาวะซีด การติดเชื้อ และความเสี่ยงเลือดออก",
      en: "Counts red cells, white cells and platelets to assess anemia, infection and bleeding risk.",
    },
  },
  {
    code: "Hb",
    full: "Hemoglobin",
    match: ["Hb"],
    desc: {
      th: "โปรตีนในเม็ดเลือดแดงที่ขนส่งออกซิเจน ค่าต่ำมากสัมพันธ์กับซีดรุนแรง อ่อนเพลีย หรือช็อกจากเสียเลือด",
      en: "The oxygen-carrying protein in red cells. Very low values mean severe anemia, fatigue or shock from blood loss.",
    },
  },
  {
    code: "Hct",
    full: "Hematocrit",
    match: ["Hct"],
    desc: {
      th: "สัดส่วนปริมาตรเม็ดเลือดแดงต่อเลือดทั้งหมด ช่วยประเมินความเข้มข้นของเลือด ภาวะขาดน้ำ หรือเสียเลือด",
      en: "The share of blood volume made of red cells. Helps judge concentration, dehydration or blood loss.",
    },
  },
  {
    code: "WBC",
    full: "White Blood Cell Count",
    match: ["WBC"],
    desc: {
      th: "จำนวนเม็ดเลือดขาว ค่าสูงมักพบในการอักเสบหรือติดเชื้อ ค่าต่ำพบในไวรัสบางชนิดหรือโรคไขกระดูก",
      en: "Immune cell count. High in inflammation or infection; low in some viral infections or marrow disease.",
    },
  },
  {
    code: "Platelet / Smear",
    full: "Platelet Count & Peripheral Blood Smear",
    match: ["Platelet", "Smear"],
    desc: {
      th: "จำนวนเกล็ดเลือดและสเมียร์ใต้กล้องจุลทรรศน์ ใช้ยืนยันจำนวนและรูปร่างเมื่อพบค่าผิดปกติหรือวิกฤต",
      en: "Platelet count plus a microscope smear to confirm numbers and shape when a value is abnormal or critical.",
    },
  },
  {
    code: "UA",
    full: "Urinalysis",
    match: ["UA"],
    desc: {
      th: "ตรวจปัสสาวะทางกายภาพ เคมี และกล้องจุลทรรศน์ เช่น ความขุ่น เม็ดเลือดขาว กลูโคส คีโตน บิลิรูบิน และเลือด",
      en: "Physical, chemical and microscopic urine exam: turbidity, white cells, glucose, ketones, bilirubin and blood.",
    },
  },
  {
    code: "FBS / HbA1c",
    full: "Fasting Blood Sugar & Glycated Hemoglobin",
    match: ["FBS", "Glucose", "HbA1c"],
    desc: {
      th: "น้ำตาลในเลือดและน้ำตาลสะสม หากสูงจัดร่วมกับหอบ ซึม หรือมีคีโตน ต้องเฝ้าระวังภาวะฉุกเฉินทางเมตาบอลิซึม",
      en: "Blood sugar and its 3-month average. Very high with deep breathing, drowsiness or ketones signals a metabolic emergency.",
    },
  },
  {
    code: "Creatinine / BUN",
    full: "Serum Creatinine & Blood Urea Nitrogen",
    match: ["Creatinine", "BUN"],
    desc: {
      th: "ตัวชี้วัดการทำงานของไตและภาวะขาดน้ำ ค่าสูงอาจบ่งชี้ไตทำงานลดลงหรือขาดน้ำรุนแรง",
      en: "Markers of kidney function and hydration. Rising values mean the kidneys are failing or the patient is very dry.",
    },
  },
  {
    code: "K⁺ / Na⁺",
    full: "Serum Potassium & Sodium",
    match: ["K+", "Na+"],
    desc: {
      th: "เกลือแร่สำคัญต่อหัวใจ ระบบประสาท และสมดุลน้ำ โพแทสเซียมสูงหรือต่ำมากกระทบจังหวะหัวใจ",
      en: "Electrolytes the heart and nerves depend on. Potassium that's too high or low can disturb heart rhythm.",
    },
  },
  {
    code: "PT / INR / aPTT",
    full: "Prothrombin Time, INR & Activated Partial Thromboplastin Time",
    match: ["INR", "PT / INR", "aPTT"],
    desc: {
      th: "เวลาการแข็งตัวของเลือด ประเมินความเสี่ยงเลือดออก ตับบกพร่อง หรือเสียเลือดรุนแรง",
      en: "Clotting times. Assess bleeding risk, liver failure or massive blood loss.",
    },
  },
  {
    code: "Blood Gas / Lactate",
    full: "Arterial/Venous Blood Gas & Lactate",
    match: ["Lactate", "pH", "pH / HCO3-", "pH / pO2"],
    desc: {
      th: "สมดุลกรด-ด่าง ออกซิเจน และกรดแลคติก ดูภาวะเนื้อเยื่อขาดออกซิเจนหรือช็อก/ติดเชื้อรุนแรง",
      en: "Acid–base balance, oxygen and lactate. Reveals tissue hypoxia, shock or severe sepsis.",
    },
  },
  {
    code: "Bilirubin / LFT",
    full: "Bilirubin & Liver Function Tests (AST / ALT)",
    match: ["T. Bilirubin", "AST / ALT", "ALT"],
    desc: {
      th: "บิลิรูบินและเอนไซม์ตับ ประเมินตัวเหลือง การทำงานของตับ หรือเม็ดเลือดแดงแตก",
      en: "Bilirubin and liver enzymes. Assess jaundice, liver function or red-cell breakdown.",
    },
  },
  {
    code: "Amylase / Lipase",
    full: "Serum Amylase & Lipase",
    match: ["Amylase", "Lipase"],
    desc: {
      th: "เอนไซม์ตับอ่อน ใช้ประเมินตับอ่อนอักเสบเฉียบพลัน",
      en: "Pancreatic enzymes used to diagnose acute pancreatitis.",
    },
  },
];

export function glossaryFor(abbr: string): GlossaryItem | undefined {
  return GLOSSARY.find((g) => g.match.includes(abbr));
}

export type RoleId = "night-mt" | "student" | "hematology" | "chemistry" | "microscopy";

export const ROLES: { id: RoleId; name: L; focus: L }[] = [
  {
    id: "night-mt",
    name: { th: "นักเทคนิคการแพทย์เวรดึก", en: "Night-shift medical technologist" },
    focus: {
      th: "เฝ้าระวังค่าวิกฤต ทวนสอบคุณภาพสิ่งส่งตรวจ และประสานแพทย์เวรอย่างรวดเร็ว",
      en: "Watch for critical values, verify specimen quality and reach the on-call doctor fast.",
    },
  },
  {
    id: "student",
    name: { th: "นักศึกษาเทคนิคการแพทย์ฝึกหัด", en: "MT student intern" },
    focus: {
      th: "ฝึกเชื่อมโยงอาการ ภาพทางคลินิก การสั่งตรวจ และค่าอ้างอิงอย่างเป็นระบบ",
      en: "Practise linking symptoms, clinical signs, test orders and reference ranges systematically.",
    },
  },
  {
    id: "hematology",
    name: { th: "แผนกโลหิตวิทยา", en: "Hematology bench" },
    focus: {
      th: "CBC, Platelet/Smear, PT/INR/aPTT ภาวะซีด การแข็งตัวของเลือด และความเสี่ยงเลือดออก",
      en: "CBC, platelets/smear and PT/INR/aPTT: anemia, clotting and bleeding risk.",
    },
  },
  {
    id: "chemistry",
    name: { th: "แผนกเคมีคลินิก", en: "Clinical chemistry bench" },
    focus: {
      th: "น้ำตาล ค่าไต เกลือแร่ ค่าตับ และเอนไซม์ตับอ่อน",
      en: "Glucose, kidney, electrolytes, liver and pancreatic enzymes.",
    },
  },
  {
    id: "microscopy",
    name: { th: "แผนกจุลทรรศน์ศาสตร์คลินิก", en: "Clinical microscopy bench" },
    focus: {
      th: "UA ตะกอนเม็ดเลือดขาว คีโตน การคัดกรองการติดเชื้อ และ Blood Gas/Lactate",
      en: "UA, white-cell sediment, ketones, infection screening and blood gas/lactate.",
    },
  },
];

export const ROLE_BY_ID = Object.fromEntries(ROLES.map((r) => [r.id, r])) as Record<RoleId, (typeof ROLES)[number]>;
