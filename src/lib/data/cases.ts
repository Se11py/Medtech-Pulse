import type { ClinicalCase, Flag, L, LabRow } from "../types";

/* ---------- compact row builders ---------- */

const M: Record<string, L> = {
  WBC: { th: "เม็ดเลือดขาว", en: "White blood cells" },
  Hb: { th: "ฮีโมโกลบิน", en: "Hemoglobin" },
  Hct: { th: "ความเข้มข้นเลือด", en: "Hematocrit" },
  Platelet: { th: "เกล็ดเลือด", en: "Platelet count" },
  Smear: { th: "สเมียร์เลือด", en: "Peripheral blood smear" },
  UA: { th: "การตรวจปัสสาวะ", en: "Urinalysis" },
  FBS: { th: "น้ำตาลในเลือด", en: "Fasting blood sugar" },
  Glucose: { th: "น้ำตาลในเลือด", en: "Blood glucose" },
  HbA1c: { th: "น้ำตาลสะสม", en: "Glycated hemoglobin" },
  Creatinine: { th: "การทำงานของไต", en: "Serum creatinine" },
  BUN: { th: "ยูเรียไนโตรเจน", en: "Blood urea nitrogen" },
  "K+": { th: "โพแทสเซียม", en: "Potassium" },
  "Na+": { th: "โซเดียม", en: "Sodium" },
  INR: { th: "ค่าการแข็งตัวของเลือด", en: "International normalized ratio" },
  "PT / INR": { th: "เวลาการแข็งตัวของเลือด", en: "Prothrombin time / INR" },
  aPTT: { th: "ระยะเวลาการแข็งตัวของเลือด", en: "Activated partial thromboplastin time" },
  Lactate: { th: "กรดแลคติก", en: "Blood lactate" },
  pH: { th: "ความเป็นกรด-ด่าง", en: "Blood pH" },
  "pH / HCO3-": { th: "กรด-ด่างและไบคาร์บอเนต", en: "pH and bicarbonate" },
  "pH / pO2": { th: "กรด-ด่างและออกซิเจน", en: "pH and oxygen tension" },
  ALT: { th: "เอนไซม์ตับ", en: "Alanine aminotransferase" },
  "AST / ALT": { th: "เอนไซม์ตับ", en: "Liver enzymes AST / ALT" },
  "T. Bilirubin": { th: "บิลิรูบินรวม", en: "Total bilirubin" },
  Lipase: { th: "เอนไซม์ตับอ่อน", en: "Serum lipase" },
  Amylase: { th: "เอนไซม์อะไมเลส", en: "Serum amylase" },
};

function r(abbr: string, value: string, ref: string, flag: Flag, note?: L): LabRow {
  return { abbr, meaning: M[abbr] ?? { th: abbr, en: abbr }, value, ref, flag, note };
}

const n = (abbr: string, value: string, ref: string) => r(abbr, value, ref, "normal");

/* Normal background results reused across cases */
const UA_NEG = [n("UA", "Clear, negative", "Negative")];
const PLT_N = (v: number) => [n("Platelet", `${v} ×10³/µL`, "150–450 ×10³/µL")];
const INR_N = (v = "1.1") => [n("INR", v, "0.8–1.2")];
const K_N = (v: string) => [n("K+", `${v} mmol/L`, "3.5–5.1 mmol/L")];
const LIP_N = (v: number) => [n("Lipase", `${v} U/L`, "13–60 U/L")];
const ALT_N = (v: number) => [n("ALT", `${v} U/L`, "7–45 U/L")];
const LAC_N = (v: string) => [n("Lactate", `${v} mmol/L`, "0.5–2.0 mmol/L")];
const FBS_N = (v: number) => [n("FBS", `${v} mg/dL`, "70–99 mg/dL")];
const CR_N = (v: string, ref = "0.7–1.3 mg/dL") => [n("Creatinine", `${v} mg/dL`, ref)];

/* ---------- the 12-case bank ---------- */

export const CASES: ClinicalCase[] = [
  {
    id: 1,
    code: "DHF",
    specimenId: "SP-2612-0104",
    severity: "moderate",
    condition: { th: "เกล็ดเลือดต่ำ", en: "Thrombocytopenia" },
    title: {
      th: "ไข้สูง ปวดกระบอกตา และจุดเลือดออกใต้ผิวหนัง",
      en: "High fever, retro-orbital pain and petechiae",
    },
    patient: { sex: "F", age: 19, ward: { th: "ห้องฉุกเฉิน", en: "Emergency room" } },
    symptoms: {
      th: "มีไข้สูงมา 3 วัน ปวดกระบอกตา คลื่นไส้เล็กน้อย และพบจุดแดงอมม่วงขนาดเล็กคล้ายจุดเลือดออกใต้ผิวหนังบริเวณแขนทั้งสองข้าง",
      en: "Three days of high fever with pain behind the eyes and mild nausea. Small red-purple pinpoint spots that look like bleeding under the skin have appeared on both arms.",
    },
    skin: "flushed",
    marks: ["flushed-face", "petechiae-arms"],
    specimen: "blood-normal",
    vitals: { t: 38.9, hr: 104, bp: "108/70", rr: 20, spo2: 98, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 158,
        y: 162,
        label: { th: "จุดเลือดออกใต้ผิวหนัง", en: "Petechiae" },
        detail: {
          th: "จุดแดงขนาดเล็กที่ไม่จางเมื่อกด สัมพันธ์กับเกล็ดเลือดต่ำ ควรตรวจนับเกล็ดเลือดและสเมียร์ยืนยัน",
          en: "Small red spots that don't blanch when pressed point to low platelets. Count platelets and confirm on a smear.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 40,
        label: { th: "ใบหน้าแดงและไข้สูง", en: "Flushed face, high fever" },
        detail: {
          th: "ควรตรวจ CBC ร่วมกับ Platelet & Smear เพื่อประเมินเม็ดเลือดและเกล็ดเลือดอย่างแม่นยำ",
          en: "Order a CBC with Platelet & Smear to assess blood cells and platelets accurately.",
        },
      },
    ],
    recommendedTests: ["CBC", "PLT_SMEAR"],
    results: {
      CBC: [r("WBC", "3.2 ×10³/µL", "4.5–11.0 ×10³/µL", "low"), n("Hct", "44.8 %", "36.0–46.0 %")],
      PLT_SMEAR: [
        r("Platelet", "42 ×10³/µL", "150–450 ×10³/µL", "critLow"),
        r("Smear", "Confirmed low, no clumps", "Adequate platelets", "abnormal", {
          th: "ยืนยันต่ำจริง",
          en: "true low",
        }),
      ],
      UA: [n("UA", "Clear, WBC 0–2 /HPF", "Clear, WBC 0–5 /HPF")],
      GLUCOSE_HBA1C: FBS_N(91),
      RENAL_PANEL: CR_N("0.8", "0.6–1.2 mg/dL"),
      ELECTROLYTES: K_N("4.0"),
      COAG_PANEL: INR_N(),
      GAS_LACTATE: LAC_N("1.4"),
      LFT_BILIRUBIN: ALT_N(34),
      PANCREAS_ENZYME: LIP_N(29),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ยืนยันสเมียร์ว่าไม่มีการเกาะกลุ่มหลอกของเกล็ดเลือด แล้วรีบแจ้งเกล็ดเลือดต่ำวิกฤต (42 ×10³/µL) ให้แพทย์ทราบ พร้อมติดตาม CBC/Hct",
          en: "Confirm on the smear that there's no platelet clumping, then call the doctor right away with the critical platelet count (42 ×10³/µL) and follow up CBC/Hct.",
        },
        explanation: {
          th: "ถูกต้อง สเมียร์ยืนยันว่าเกล็ดเลือดต่ำจริง ร่วมกับจุดเลือดออกใต้ผิวหนัง ต้องรีบแจ้งแพทย์และติดตาม CBC/Hct อย่างใกล้ชิด",
          en: "Correct. The smear confirms a true low platelet count, and with petechiae the doctor must be called now and CBC/Hct watched closely.",
        },
      },
      {
        correct: false,
        text: {
          th: "เก็บไว้รายงานพร้อมใบตรวจตอนเช้า เพื่อลดการโทรรบกวนแพทย์ช่วงเวรดึกเพราะผู้ป่วยยังไม่ช็อก",
          en: "Hold it for the morning batch to avoid waking the doctor, since the patient isn't in shock yet.",
        },
        explanation: {
          th: "ไม่เหมาะสม ค่าเกล็ดเลือดต่ำวิกฤตต้องรายงานแพทย์ทันที ไม่รอถึงเช้า",
          en: "Not appropriate. A critical platelet count is reported immediately, not in the morning.",
        },
      },
      {
        correct: false,
        text: {
          th: "รายงานว่าผลปกติเพราะ Hct ยังอยู่ในเกณฑ์ และไม่ต้องระบุผลเกล็ดเลือดหรือสเมียร์",
          en: "Report the results as normal because Hct is in range, leaving out the platelet and smear results.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ต้องรายงานผลเกล็ดเลือดต่ำและผลยืนยันตามความเป็นจริง",
          en: "Wrong. The low platelet count and its confirmation must be reported as they are.",
        },
      },
      {
        correct: false,
        text: {
          th: "ส่งตัวอย่างไปตรวจซ้ำที่แผนกอื่นโดยไม่บันทึกผลใน LIS จนกว่าจะเปลี่ยนเวรเช้า",
          en: "Send the sample to another section to repeat, without entering anything in the LIS until the morning shift.",
        },
        explanation: {
          th: "ไม่เหมาะสม ต้องทวนสอบและรายงานผลตามระบบคุณภาพ และแจ้งแพทย์ทันที",
          en: "Not appropriate. Verify, record in the quality system and call the doctor now.",
        },
      },
    ],
    call: { kind: "critical", recipient: { th: "แพทย์เวร ER", en: "ER physician" }, analytes: ["Plt 42"] },
  },
  {
    id: 2,
    code: "ANEM",
    specimenId: "SP-2612-0118",
    severity: "moderate",
    condition: { th: "ภาวะซีดรุนแรง", en: "Severe anemia" },
    title: { th: "อ่อนเพลีย หน้ามืด และซีดจางชัดเจน", en: "Fatigue, light-headedness and marked pallor" },
    patient: { sex: "F", age: 27, ward: { th: "อายุรกรรม", en: "Medical ward" } },
    symptoms: {
      th: "อ่อนเพลียเรื้อรัง หน้ามืดง่ายเมื่อลุกยืน เหนื่อยหอบเมื่อขึ้นบันได ใบหน้า เยื่อบุตา และริมฝีปากซีดจางชัดเจน",
      en: "Long-standing tiredness, gets light-headed on standing and breathless on stairs. Face, conjunctivae and lips are visibly pale.",
    },
    skin: "pale",
    marks: ["pale-face"],
    specimen: "blood-thin",
    vitals: { t: 36.8, hr: 112, bp: "102/64", rr: 22, spo2: 97, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 100,
        y: 36,
        label: { th: "เยื่อบุตาและใบหน้าซีด", en: "Pale conjunctivae and face" },
        detail: {
          th: "ความซีดสัมพันธ์กับฮีโมโกลบินที่ลดลง ควรตรวจ CBC เพื่อประเมินภาวะโลหิตจาง",
          en: "Pallor tracks with low hemoglobin. Order a CBC to assess anemia.",
        },
      },
      {
        id: "b",
        x: 110,
        y: 110,
        label: { th: "ใจสั่น เหนื่อยง่าย", en: "Palpitations, breathless" },
        detail: {
          th: "Hb ต่ำทำให้ขนส่งออกซิเจนได้น้อย หัวใจจึงเต้นเร็วชดเชย ควรดูสเมียร์ประกอบเพื่อดูรูปร่างเม็ดเลือดแดง",
          en: "Low Hb carries less oxygen, so the heart races to compensate. A smear shows red-cell shape.",
        },
      },
    ],
    recommendedTests: ["CBC", "PLT_SMEAR"],
    results: {
      CBC: [
        r("Hb", "6.8 g/dL", "12.0–16.0 g/dL", "critLow"),
        r("Hct", "21.4 %", "36.0–46.0 %", "critLow"),
        n("WBC", "6.5 ×10³/µL", "4.5–11.0 ×10³/µL"),
      ],
      PLT_SMEAR: [
        n("Platelet", "255 ×10³/µL", "150–450 ×10³/µL"),
        r("Smear", "Hypochromia, microcytosis", "Normochromic normocytic", "abnormal", {
          th: "ติดสีจาง/เซลล์เล็ก",
          en: "pale, small cells",
        }),
      ],
      UA: UA_NEG,
      GLUCOSE_HBA1C: FBS_N(86),
      RENAL_PANEL: CR_N("0.8", "0.6–1.2 mg/dL"),
      ELECTROLYTES: K_N("4.1"),
      COAG_PANEL: INR_N("1.0"),
      GAS_LACTATE: LAC_N("1.7"),
      LFT_BILIRUBIN: ALT_N(21),
      PANCREAS_ENZYME: LIP_N(26),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบผล CBC และสเมียร์ที่พบ Hb 6.8 g/dL (ต่ำวิกฤต) แล้วรีบแจ้งแพทย์ผู้ดูแลทันที",
          en: "Verify the CBC and smear showing Hb 6.8 g/dL (critical low), then call the attending doctor immediately.",
        },
        explanation: {
          th: "ถูกต้อง Hb 6.8 g/dL อยู่ในระดับวิกฤต ต้องทวนสอบและแจ้งแพทย์ทันทีเพื่อวางแผนการดูแล",
          en: "Correct. Hb 6.8 g/dL is critical: verify it and call the doctor right away so care can be planned.",
        },
      },
      {
        correct: false,
        text: {
          th: "ปรับค่า Hb ในระบบให้ใกล้ค่าปกติเล็กน้อย เพื่อไม่ให้ผู้ป่วยกังวลก่อนพบแพทย์ตอนสาย",
          en: "Nudge the Hb value in the system closer to normal so the patient doesn't worry before seeing the doctor later.",
        },
        explanation: {
          th: "ผิดจรรยาบรรณวิชาชีพ ห้ามแก้ไขหรือบิดเบือนผลตรวจโดยเด็ดขาด",
          en: "A breach of professional ethics. Results are never altered.",
        },
      },
      {
        correct: false,
        text: {
          th: "แนะนำให้ดื่มน้ำมากๆ แล้วนัดตรวจซ้ำใน 2 สัปดาห์ โดยไม่แจ้งผลคืนนี้",
          en: "Advise drinking plenty of water and recheck in two weeks without reporting tonight's result.",
        },
        explanation: {
          th: "ไม่เหมาะสม Hb 6.8 g/dL ต้องรายงานแพทย์ทันที",
          en: "Not appropriate. Hb 6.8 g/dL is reported to the doctor immediately.",
        },
      },
      {
        correct: false,
        text: {
          th: "วางหลอดเลือดไว้ในชั้นรอตรวจพร้อมงานทั่วไป โดยไม่แจ้งความผิดปกติของ Hb",
          en: "Put the tube in the routine rack with the regular work and say nothing about the Hb.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ค่าวิกฤตต้องทวนสอบและรายงานทันทีตามมาตรฐาน",
          en: "Wrong. Critical values are verified and reported immediately, by standard.",
        },
      },
    ],
    call: { kind: "critical", recipient: { th: "แพทย์อายุรกรรมเวร", en: "On-call internist" }, analytes: ["Hb 6.8", "Hct 21.4"] },
  },
  {
    id: 3,
    code: "PYELO",
    specimenId: "SP-2612-0142",
    severity: "high",
    condition: { th: "กรวยไตอักเสบ", en: "Pyelonephritis" },
    title: { th: "ปวดบั้นเอว ไข้สูงหนาวสั่น และปัสสาวะขุ่น", en: "Flank pain, fever with rigors, cloudy urine" },
    patient: { sex: "M", age: 34, ward: { th: "ห้องฉุกเฉิน", en: "Emergency room" } },
    symptoms: {
      th: "ปัสสาวะแสบขัดมา 2 วัน คืนนี้มีไข้สูง หนาวสั่น ปวดตื้อบั้นเอวด้านขวา และปัสสาวะขุ่นเข้มผิดปกติ",
      en: "Two days of burning urination. Tonight: high fever, shaking chills, a dull ache in the right flank and unusually dark, cloudy urine.",
    },
    skin: "flushed",
    marks: ["right-flank", "flushed-face"],
    specimen: "urine-turbid",
    vitals: { t: 39.1, hr: 110, bp: "118/72", rr: 22, spo2: 97, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 66,
        y: 166,
        label: { th: "ปวดบั้นเอวขวา", en: "Right flank pain" },
        detail: {
          th: "ปวดบั้นเอวร่วมกับไข้หนาวสั่น ควรตรวจ CBC, UA และ Creatinine & BUN",
          en: "Flank pain with fever and chills calls for CBC, UA and Creatinine & BUN.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 190,
        label: { th: "ปัสสาวะขุ่นเข้ม", en: "Turbid urine" },
        detail: {
          th: "ปัสสาวะขุ่นสัมพันธ์กับตะกอนเม็ดเลือดขาวและการติดเชื้อทางเดินปัสสาวะ",
          en: "Cloudy urine points to white cells in the sediment and urinary infection.",
        },
      },
    ],
    recommendedTests: ["CBC", "UA", "RENAL_PANEL"],
    results: {
      CBC: [r("WBC", "16.8 ×10³/µL", "4.5–11.0 ×10³/µL", "high"), n("Hb", "14.2 g/dL", "13.5–17.5 g/dL")],
      UA: [r("UA", "WBC 35–50 /HPF, turbid 3+", "WBC 0–5 /HPF, clear", "abnormal")],
      RENAL_PANEL: [r("Creatinine", "1.4 mg/dL", "0.7–1.3 mg/dL", "high"), r("BUN", "24 mg/dL", "7–20 mg/dL", "high")],
      PLT_SMEAR: PLT_N(240),
      GLUCOSE_HBA1C: FBS_N(97),
      ELECTROLYTES: K_N("4.3"),
      COAG_PANEL: INR_N(),
      GAS_LACTATE: LAC_N("1.6"),
      LFT_BILIRUBIN: ALT_N(27),
      PANCREAS_ENZYME: LIP_N(31),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ตรวจความครบถ้วนของผล CBC, UA และ Creatinine/BUN แล้วรีบส่งผลเข้าระบบ พร้อมแจ้งแพทย์เพื่อประเมินการติดเชื้อและการทำงานของไต",
          en: "Check that the CBC, UA and Creatinine/BUN are complete, release them promptly and notify the doctor so infection and kidney function can be assessed.",
        },
        explanation: {
          th: "ถูกต้อง WBC สูง เม็ดเลือดขาวในปัสสาวะมาก และค่าไตเริ่มสูง ควรรีบรายงานแพทย์เพื่อรักษาทันท่วงที",
          en: "Correct. High WBC, many white cells in the urine and rising kidney values all need prompt reporting so treatment isn't delayed.",
        },
      },
      {
        correct: false,
        text: {
          th: "ลบผล UA ทิ้งแล้วส่งเฉพาะผลเลือด เพราะอาการปวดบั้นเอวไม่เกี่ยวกับปัสสาวะ",
          en: "Delete the UA and release only the blood results, since flank pain has nothing to do with urine.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ผล UA สัมพันธ์โดยตรงกับปัสสาวะขุ่นและปวดบั้นเอว",
          en: "Wrong. The UA relates directly to the cloudy urine and flank pain.",
        },
      },
      {
        correct: false,
        text: {
          th: "รอครบ 24 ชั่วโมงแล้วค่อยนำผลปัสสาวะและผลเลือดมาเทียบกันทีเดียว เพื่อประหยัดเวลาบันทึก",
          en: "Wait 24 hours and compare urine and blood results together to save data-entry time.",
        },
        explanation: {
          th: "ล่าช้าเกินไป ผู้ป่วยไข้สูงหนาวสั่นและค่าอักเสบสูง ควรรายงานโดยเร็ว",
          en: "Far too slow. Fever, rigors and high inflammatory markers need fast reporting.",
        },
      },
      {
        correct: false,
        text: {
          th: "บันทึกว่าปัสสาวะปกติเพราะสีเหลืองเข้มใกล้เคียงปกติ โดยไม่ตรวจตะกอน",
          en: "Record the urine as normal because dark yellow is close enough, and skip the sediment.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ตะกอนปัสสาวะและค่าอักเสบต้องรายงานตามผลจริง",
          en: "Wrong. Sediment and inflammatory results are reported as found.",
        },
      },
    ],
    call: { kind: "urgent", recipient: { th: "แพทย์เวร ER", en: "ER physician" }, analytes: ["WBC 16.8", "UA WBC 35–50"] },
  },
  {
    id: 4,
    code: "DKA",
    specimenId: "SP-2612-0189",
    severity: "critical",
    condition: { th: "DKA / น้ำตาลสูงวิกฤต", en: "DKA / hyperglycemia" },
    title: { th: "หอบลึก ซึมสับสน และน้ำตาลสูงจัด", en: "Deep breathing, confusion, very high sugar" },
    patient: { sex: "M", age: 46, ward: { th: "ER STAT", en: "ER resus" } },
    symptoms: {
      th: "หายใจหอบลึก กระหายน้ำจัด ปัสสาวะบ่อย และซึมสับสนพูดไม่รู้เรื่องใน 3 ชั่วโมงที่ผ่านมา มีประวัติหยุดฉีดยาเองหลายวัน",
      en: "Deep, laboured breathing, intense thirst, frequent urination and increasing confusion over 3 hours. Stopped his insulin injections several days ago.",
    },
    skin: "normal",
    marks: ["deep-breathing", "confusion"],
    specimen: "urine-ketone",
    vitals: { t: 37.2, hr: 118, bp: "96/58", rr: 30, spo2: 98, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 100,
        y: 112,
        label: { th: "หายใจหอบลึก (Kussmaul)", en: "Kussmaul breathing" },
        detail: {
          th: "ร่างกายพยายามขับกรดออกทางลมหายใจ ควรตรวจ Glucose, UA (ดูคีโตน) และ Blood Gas",
          en: "The body is blowing off acid. Check glucose, UA for ketones, and blood gas.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 26,
        label: { th: "ซึมสับสน", en: "Confusion" },
        detail: {
          th: "น้ำตาลสูงจัดร่วมกับคีโตนต้องทวนสอบและแจ้งแพทย์ทันที",
          en: "Very high glucose with ketones must be verified and called in immediately.",
        },
      },
    ],
    recommendedTests: ["GLUCOSE_HBA1C", "UA", "GAS_LACTATE"],
    results: {
      GLUCOSE_HBA1C: [r("Glucose", "475 mg/dL", "70–99 mg/dL", "critHigh"), r("HbA1c", "10.8 %", "4.0–5.6 %", "high")],
      UA: [r("UA", "Glucose 4+, ketone 3+", "Negative", "critAbnormal", { th: "คีโตนสูงมาก", en: "heavy ketones" })],
      GAS_LACTATE: [
        r("pH / HCO3-", "pH 7.24 / HCO₃⁻ 12", "pH 7.35–7.45", "critLow", { th: "เลือดเป็นกรด", en: "acidosis" }),
        r("Lactate", "2.3 mmol/L", "0.5–2.0 mmol/L", "high"),
      ],
      RENAL_PANEL: [r("Creatinine", "2.0 mg/dL", "0.7–1.3 mg/dL", "high")],
      ELECTROLYTES: K_N("4.9"),
      CBC: [r("WBC", "12.4 ×10³/µL", "4.5–11.0 ×10³/µL", "high")],
      PLT_SMEAR: PLT_N(275),
      COAG_PANEL: INR_N(),
      LFT_BILIRUBIN: ALT_N(25),
      PANCREAS_ENZYME: LIP_N(34),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบน้ำตาลสูงวิกฤต (475 mg/dL), Ketone 3+ และค่ากรด-ด่างทันที แจ้งแพทย์ฉุกเฉินแบบเร่งด่วน และบันทึกเวลาตามระบบค่าวิกฤต",
          en: "Verify the critical glucose (475 mg/dL), ketone 3+ and acid–base results now, call the ER doctor urgently and log the time per critical-value policy.",
        },
        explanation: {
          th: "ยอดเยี่ยม น้ำตาลสูงวิกฤตร่วมกับคีโตนและเลือดเป็นกรด ต้องทวนสอบ แจ้งแพทย์ทันที และบันทึกเวลาชัดเจน",
          en: "Excellent. Critical glucose with ketones and acidosis: verify, call immediately, and document the time.",
        },
      },
      {
        correct: false,
        text: {
          th: "แนะนำให้ผู้ป่วยกลับบ้านไปทานอาหารเช้าก่อน แล้วค่อยกลับมาเจาะเลือดซ้ำพรุ่งนี้",
          en: "Tell the patient to go home, have breakfast and come back tomorrow for a repeat draw.",
        },
        explanation: {
          th: "อันตรายมาก ผู้ป่วยซึมสับสน หอบลึก และมีค่าวิกฤต ต้องได้รับการดูแลฉุกเฉินทันที",
          en: "Dangerous. A confused, hyperventilating patient with critical values needs emergency care now.",
        },
      },
      {
        correct: false,
        text: {
          th: "เจือจางตัวอย่างซ้ำโดยไม่บันทึกเหตุผล และชะลอการรายงานจนพ้นเวรดึก",
          en: "Re-dilute the sample without documenting why, and hold the report until the night shift ends.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ค่าวิกฤตต้องดำเนินการตามขั้นตอนมาตรฐานและแจ้งแพทย์ทันที",
          en: "Wrong. Critical values follow the standard procedure and are called in now.",
        },
      },
      {
        correct: false,
        text: {
          th: "รายงานเฉพาะน้ำตาลอย่างเดียว ไม่ต้องระบุคีโตนหรือค่ากรด-ด่าง",
          en: "Report only the glucose, leaving out the ketones and acid–base results.",
        },
        explanation: {
          th: "ไม่ครบถ้วน คีโตนและค่ากรด-ด่างสะท้อนภาวะเมตาบอลิซึมที่สำคัญ",
          en: "Incomplete. Ketones and acid–base status are central to the picture.",
        },
      },
    ],
    call: { kind: "critical", recipient: { th: "แพทย์เวร ER", en: "ER physician" }, analytes: ["Glu 475", "pH 7.24", "Ket 3+"] },
  },
  {
    id: 5,
    code: "BLEED",
    specimenId: "SP-2612-0214",
    severity: "critical",
    condition: { th: "เสียเลือด / เลือดไม่แข็งตัว", en: "Hemorrhage & coagulopathy" },
    title: { th: "ซีดเฉียบพลัน จ้ำเลือดใหญ่ และเลือดออกไม่หยุด", en: "Acute pallor, large bruising, uncontrolled bleeding" },
    patient: { sex: "M", age: 52, ward: { th: "Trauma STAT", en: "Trauma bay" } },
    symptoms: {
      th: "ประสบอุบัติเหตุกระแทกแรง มีจ้ำเลือดขนาดใหญ่และเลือดออกไม่หยุด ซีดจัด ชีพจรเร็ว มอนิเตอร์สัญญาณชีพแจ้งเตือน",
      en: "High-impact accident. Large bruises and bleeding that won't stop. Very pale, rapid pulse, vital-signs monitor alarming.",
    },
    skin: "ashen",
    marks: ["ecchymosis", "bleeding", "pale-face"],
    specimen: "blood-thin",
    vitals: { t: 35.9, hr: 138, bp: "78/42", rr: 28, spo2: 93, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 82,
        y: 236,
        label: { th: "จ้ำเลือดขนาดใหญ่", en: "Large ecchymosis" },
        detail: {
          th: "เฝ้าระวังการเสียเลือด เกล็ดเลือดต่ำ และการแข็งตัวของเลือดผิดปกติ",
          en: "Watch for blood loss, low platelets and abnormal clotting.",
        },
      },
      {
        id: "b",
        x: 110,
        y: 112,
        label: { th: "สัญญาณชีพวิกฤต", en: "Critical vitals" },
        detail: {
          th: "เสียเลือดเฉียบพลัน ต้องตรวจ CBC, Platelet & Smear และ PT/INR & aPTT เร่งด่วน",
          en: "Acute blood loss: CBC, Platelet & Smear and PT/INR & aPTT STAT.",
        },
      },
    ],
    recommendedTests: ["CBC", "PLT_SMEAR", "COAG_PANEL"],
    results: {
      CBC: [r("Hb", "5.4 g/dL", "12.0–16.0 g/dL", "critLow"), r("Hct", "16.8 %", "36.0–46.0 %", "critLow")],
      PLT_SMEAR: [
        r("Platelet", "24 ×10³/µL", "150–450 ×10³/µL", "critLow"),
        r("Smear", "Marked thrombocytopenia", "Adequate platelets", "critAbnormal"),
      ],
      COAG_PANEL: [
        r("PT / INR", "24.8 s / INR 2.4", "INR 0.8–1.2", "critHigh"),
        r("aPTT", "56.0 s", "25.0–38.0 s", "high"),
      ],
      GAS_LACTATE: [r("Lactate", "4.9 mmol/L", "0.5–2.0 mmol/L", "critHigh")],
      RENAL_PANEL: [r("Creatinine", "1.6 mg/dL", "0.7–1.3 mg/dL", "high")],
      GLUCOSE_HBA1C: [r("FBS", "118 mg/dL", "70–99 mg/dL", "high")],
      UA: [r("UA", "Blood 2+", "Negative", "abnormal")],
      ELECTROLYTES: K_N("4.5"),
      LFT_BILIRUBIN: ALT_N(42),
      PANCREAS_ENZYME: LIP_N(30),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบสิ่งส่งตรวจและผลวิกฤต (Hb 5.4, Platelet 24, INR 2.4) ทันที โทรแจ้งแพทย์ฉุกเฉินเร่งด่วนสูงสุด และประสานตามขั้นตอนฉุกเฉิน",
          en: "Verify the specimen and critical results (Hb 5.4, Plt 24, INR 2.4) at once, call the trauma doctor at top priority and follow the emergency protocol.",
        },
        explanation: {
          th: "ถูกต้อง ฮีโมโกลบิน เกล็ดเลือด และการแข็งตัวของเลือดผิดปกติพร้อมกัน ต้องทวนสอบและแจ้งทันทีอย่างชัดเจน",
          en: "Correct. Hemoglobin, platelets and clotting all critical at once: verify and call immediately and clearly.",
        },
      },
      {
        correct: false,
        text: {
          th: "พักเคสนี้ไว้ไปทำเคสที่อาการนิ่งกว่า แล้วค่อยกลับมาดูผลใกล้หมดเวร",
          en: "Park this case, work on more stable ones, and come back to it near the end of the shift.",
        },
        explanation: {
          th: "ไม่ถูกต้อง เคสวิกฤตต้องได้รับความสำคัญและรายงานทันที",
          en: "Wrong. Critical cases come first and are reported now.",
        },
      },
      {
        correct: false,
        text: {
          th: "ส่งเฉพาะค่าเกล็ดเลือด ไม่แจ้ง Hb หรือ PT/INR เพื่อให้รายงานดูไม่ซับซ้อน",
          en: "Release only the platelet count, leaving out Hb and PT/INR so the report looks simpler.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ต้องรายงานผลวิกฤตครบถ้วนเพื่อประกอบการตัดสินใจของทีมแพทย์",
          en: "Wrong. All critical results are reported so the team can decide.",
        },
      },
      {
        correct: false,
        text: {
          th: "รอผลตรวจซ้ำวันถัดไปก่อน จึงค่อยแจ้งค่าผิดปกติในระบบฉุกเฉิน",
          en: "Wait for a repeat test tomorrow before flagging anything in the emergency system.",
        },
        explanation: {
          th: "ไม่เหมาะสม ภาวะวิกฤตต้องรายงานทันทีตามระบบแจ้งเตือนค่าวิกฤต",
          en: "Not appropriate. Critical findings go through the critical-value system now.",
        },
      },
    ],
    call: {
      kind: "critical",
      recipient: { th: "แพทย์ Trauma", en: "Trauma team lead" },
      analytes: ["Hb 5.4", "Plt 24", "INR 2.4"],
    },
  },
  {
    id: 6,
    code: "HYPERK",
    specimenId: "SP-2612-0251",
    severity: "critical",
    condition: { th: "โพแทสเซียมสูงวิกฤต", en: "Severe hyperkalemia" },
    title: { th: "ใจสั่น อ่อนแรง และปัสสาวะออกน้อยมาก", en: "Palpitations, weakness, almost no urine" },
    patient: { sex: "M", age: 58, ward: { th: "ฉุกเฉิน/ไตเทียม", en: "ER / dialysis" } },
    symptoms: {
      th: "ปัสสาวะออกน้อยมาก 2 วัน ใจสั่นคล้ายหัวใจเต้นสะดุด แขนขาอ่อนแรง มีโรคไตเรื้อรังและขาดการฟอกไตตามนัด มอนิเตอร์คลื่นหัวใจแจ้งเตือน",
      en: "Very little urine for 2 days, a fluttering, skipping heartbeat and weak limbs. Chronic kidney disease, missed his dialysis sessions. Cardiac monitor alarming.",
    },
    skin: "normal",
    marks: ["heart", "kidneys"],
    specimen: "blood-normal",
    vitals: { t: 36.6, hr: 52, bp: "150/92", rr: 20, spo2: 96, rhythm: "peaked-t" },
    hotspots: [
      {
        id: "a",
        x: 110,
        y: 110,
        label: { th: "คลื่นหัวใจผิดปกติ", en: "Abnormal ECG" },
        detail: {
          th: "คลื่น T สูงแหลมเป็นสัญญาณโพแทสเซียมสูง ควรตรวจ Electrolytes และ Creatinine & BUN เร่งด่วน",
          en: "Tall, peaked T waves suggest high potassium. Electrolytes and Creatinine & BUN STAT.",
        },
      },
      {
        id: "b",
        x: 115,
        y: 160,
        label: { th: "ไตวายเรื้อรัง ขาดฟอกไต", en: "CKD, missed dialysis" },
        detail: {
          th: "เฝ้าระวังของเสียคั่งและโพแทสเซียมสูงวิกฤต",
          en: "Expect retained waste products and dangerous potassium.",
        },
      },
    ],
    recommendedTests: ["ELECTROLYTES", "RENAL_PANEL"],
    results: {
      ELECTROLYTES: [r("K+", "6.7 mmol/L", "3.5–5.1 mmol/L", "critHigh"), r("Na+", "133 mmol/L", "136–145 mmol/L", "low")],
      RENAL_PANEL: [r("Creatinine", "5.6 mg/dL", "0.7–1.3 mg/dL", "critHigh"), r("BUN", "78 mg/dL", "7–20 mg/dL", "critHigh")],
      CBC: [r("Hb", "9.3 g/dL", "13.5–17.5 g/dL", "low")],
      PLT_SMEAR: PLT_N(218),
      GLUCOSE_HBA1C: [r("FBS", "101 mg/dL", "70–99 mg/dL", "high")],
      UA: [r("UA", "Protein 2+, low volume", "Negative", "abnormal")],
      COAG_PANEL: INR_N(),
      GAS_LACTATE: LAC_N("1.9"),
      LFT_BILIRUBIN: ALT_N(24),
      PANCREAS_ENZYME: LIP_N(28),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ตรวจว่าตัวอย่างไม่เกิด Hemolysis จากการเจาะ แล้วรีบแจ้งแพทย์ฉุกเฉินสำหรับ K⁺ 6.7 mmol/L และ Creatinine/BUN สูงวิกฤต",
          en: "Check the sample isn't hemolysed from the draw, then call the ER doctor at once with K⁺ 6.7 mmol/L and the critical Creatinine/BUN.",
        },
        explanation: {
          th: "ยอดเยี่ยม K⁺ 6.7 เป็นค่าวิกฤตที่กระทบหัวใจ ควรตัดภาวะเม็ดเลือดแตกเทียมออกก่อน แล้วรายงานทันที",
          en: "Excellent. K⁺ 6.7 threatens the heart. Rule out spurious hemolysis first, then report immediately.",
        },
      },
      {
        correct: false,
        text: {
          th: "เก็บผล K⁺ และ Creatinine ไว้แจ้งพร้อมใบตรวจทั่วไปตอนเช้า",
          en: "Hold the K⁺ and creatinine to report with the routine work in the morning.",
        },
        explanation: {
          th: "อันตราย K⁺ สูงวิกฤตต้องรายงานทันที ไม่รอถึงเช้า",
          en: "Dangerous. Critical potassium is reported now, not in the morning.",
        },
      },
      {
        correct: false,
        text: {
          th: "รายงานว่า K⁺ ปกติ เพราะโซเดียมต่ำกว่าเกณฑ์เพียงเล็กน้อย",
          en: "Report K⁺ as normal because sodium is only slightly low.",
        },
        explanation: {
          th: "ไม่ถูกต้อง K⁺ และ Na⁺ เป็นคนละพารามิเตอร์ ต้องรายงานตามค่าจริง",
          en: "Wrong. K⁺ and Na⁺ are separate analytes, reported as measured.",
        },
      },
      {
        correct: false,
        text: {
          th: "ปั่นซ้ำ 3 รอบโดยไม่บันทึกเหตุผล และไม่แจ้งแพทย์จนหมดเวร",
          en: "Re-spin it three times without documenting why, and don't call anyone until the shift ends.",
        },
        explanation: {
          th: "ไม่เหมาะสม ต้องทวนสอบตามขั้นตอนและแจ้งค่าวิกฤตทันที",
          en: "Not appropriate. Verify by procedure and call critical values immediately.",
        },
      },
    ],
    call: {
      kind: "critical",
      recipient: { th: "แพทย์เวร ER", en: "ER physician" },
      analytes: ["K⁺ 6.7", "Cr 5.6", "BUN 78"],
    },
  },
  {
    id: 7,
    code: "SEPSIS",
    specimenId: "SP-2612-0279",
    severity: "critical",
    condition: { th: "ติดเชื้อในกระแสเลือด", en: "Sepsis" },
    title: { th: "ไข้สูงจัด หนาวสั่น ชีพจรเร็วในผู้สูงอายุ", en: "High fever, rigors and tachycardia in an older patient" },
    patient: { sex: "F", age: 71, ward: { th: "หอผู้ป่วยใน", en: "Inpatient ward" } },
    symptoms: {
      th: "ไข้ 39.3°C หนาวสั่นตัวโยก ชีพจร 120 ครั้ง/นาที หายใจเร็ว และซึมลงกว่าเดิมช่วงคืน มีสายสวนปัสสาวะค้างไว้",
      en: "Temperature 39.3 °C with shaking rigors, pulse 120, rapid breathing and more drowsy than earlier tonight. Has an indwelling urinary catheter.",
    },
    skin: "flushed",
    marks: ["rigors", "catheter", "confusion"],
    specimen: "urine-turbid",
    vitals: { t: 39.3, hr: 120, bp: "88/50", rr: 26, spo2: 94, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 100,
        y: 26,
        label: { th: "ไข้สูง ซึมลง", en: "Fever, drowsiness" },
        detail: {
          th: "ควรตรวจ CBC, Blood Gas & Lactate และ UA เพื่อประเมินการติดเชื้อรุนแรงและกรดแลคติก",
          en: "Order CBC, Blood Gas & Lactate and UA to assess severe infection and lactate.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 190,
        label: { th: "สายสวนปัสสาวะ", en: "Urinary catheter" },
        detail: {
          th: "สายสวนเป็นแหล่งติดเชื้อที่พบบ่อย WBC และ Lactate ช่วยประเมินความรุนแรง",
          en: "Catheters are a common infection source. WBC and lactate gauge severity.",
        },
      },
    ],
    recommendedTests: ["CBC", "GAS_LACTATE", "UA"],
    results: {
      CBC: [r("WBC", "22.4 ×10³/µL", "4.5–11.0 ×10³/µL", "critHigh"), r("Hb", "10.9 g/dL", "12.0–16.0 g/dL", "low")],
      GAS_LACTATE: [r("Lactate", "4.3 mmol/L", "0.5–2.0 mmol/L", "critHigh"), r("pH", "7.31", "7.35–7.45", "low")],
      UA: [r("UA", "WBC >100 /HPF, bacteria 3+", "WBC 0–5 /HPF", "critAbnormal")],
      PLT_SMEAR: [r("Platelet", "96 ×10³/µL", "150–450 ×10³/µL", "low")],
      RENAL_PANEL: [r("Creatinine", "1.8 mg/dL", "0.6–1.2 mg/dL", "high")],
      GLUCOSE_HBA1C: [r("FBS", "148 mg/dL", "70–99 mg/dL", "high")],
      ELECTROLYTES: K_N("4.4"),
      COAG_PANEL: [r("INR", "1.5", "0.8–1.2", "high")],
      LFT_BILIRUBIN: ALT_N(38),
      PANCREAS_ENZYME: LIP_N(32),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบ WBC สูงมาก (22.4), Lactate 4.3 mmol/L และ UA แล้วรีบแจ้งแพทย์เวรทันทีเพื่อประเมินการติดเชื้อรุนแรง",
          en: "Verify the very high WBC (22.4), lactate 4.3 mmol/L and UA, then call the ward doctor immediately for a sepsis assessment.",
        },
        explanation: {
          th: "ถูกต้อง WBC สูงมากและ Lactate วิกฤตในผู้สูงอายุที่ไข้สูงและซึมลง ต้องรายงานแพทย์ทันที",
          en: "Correct. Very high WBC and critical lactate in a febrile, drowsy older patient need an immediate call.",
        },
      },
      {
        correct: false,
        text: {
          th: "รอผลเพาะเชื้อพรุ่งนี้เสร็จก่อน จึงค่อยรายงาน WBC และ Lactate",
          en: "Wait for tomorrow's culture result before reporting WBC and lactate.",
        },
        explanation: {
          th: "ช้าเกินไป ผลที่มีอยู่ควรรายงานทันทีเพื่อประกอบการดูแลผู้ป่วย",
          en: "Too slow. The results in hand are reported now so care can start.",
        },
      },
      {
        correct: false,
        text: {
          th: "ตัดค่า Lactate ออก เพราะผู้ป่วยยังหายใจได้เองโดยไม่ต้องใช้เครื่องช่วยหายใจ",
          en: "Drop the lactate from the report since the patient is still breathing unassisted.",
        },
        explanation: {
          th: "ไม่ถูกต้อง Lactate เป็นตัวบ่งชี้สำคัญที่ต้องรายงานตามจริง",
          en: "Wrong. Lactate is a key marker and is reported as measured.",
        },
      },
      {
        correct: false,
        text: {
          th: "บันทึกว่าผลปกติ เพราะปรอทวัดไข้อาจคลาดเคลื่อน",
          en: "Record everything as normal because the thermometer might be off.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ต้องรายงานผลทางห้องปฏิบัติการตามความเป็นจริง",
          en: "Wrong. Laboratory results are reported as they are.",
        },
      },
    ],
    call: {
      kind: "critical",
      recipient: { th: "แพทย์เวรหอผู้ป่วย", en: "Ward doctor on call" },
      analytes: ["WBC 22.4", "Lac 4.3"],
    },
  },
  {
    id: 8,
    code: "AKI",
    specimenId: "SP-2612-0308",
    severity: "high",
    condition: { th: "ไตวายเฉียบพลัน", en: "Acute kidney injury" },
    title: { th: "คลื่นไส้อาเจียน ปัสสาวะน้อย และของเสียคั่ง", en: "Nausea, low urine output, uremia" },
    patient: { sex: "M", age: 63, ward: { th: "อายุรกรรม", en: "Medical ward" } },
    symptoms: {
      th: "เบื่ออาหาร คลื่นไส้อาเจียนซ้ำๆ ปัสสาวะออกน้อยลงมากใน 48 ชั่วโมง และบวมที่หลังเท้า หลังทานยาแก้ปวดต่อเนื่อง",
      en: "Poor appetite, repeated vomiting and much less urine over 48 hours, with swelling on the tops of the feet after taking painkillers continuously.",
    },
    skin: "normal",
    marks: ["kidneys", "ankle-edema"],
    specimen: "urine-scant",
    vitals: { t: 36.9, hr: 96, bp: "152/94", rr: 20, spo2: 97, rhythm: "sinus" },
    hotspots: [
      {
        id: "a",
        x: 120,
        y: 298,
        label: { th: "บวมหลังเท้า ปัสสาวะน้อย", en: "Ankle edema, oliguria" },
        detail: {
          th: "ควรตรวจ Creatinine & BUN และ Electrolytes เพื่อประเมินไตและเกลือแร่",
          en: "Check Creatinine & BUN and Electrolytes for kidney function and salts.",
        },
      },
      {
        id: "b",
        x: 85,
        y: 160,
        label: { th: "ยาแก้ปวด NSAIDs", en: "NSAID use" },
        detail: {
          th: "ยาแก้ปวดกลุ่ม NSAIDs ทำให้ไตทำงานลดลงเฉียบพลันได้ ค่าไตช่วยยืนยัน",
          en: "NSAIDs can cause acute kidney injury. Kidney values confirm it.",
        },
      },
    ],
    recommendedTests: ["RENAL_PANEL", "ELECTROLYTES"],
    results: {
      RENAL_PANEL: [r("Creatinine", "4.2 mg/dL", "0.7–1.3 mg/dL", "critHigh"), r("BUN", "68 mg/dL", "7–20 mg/dL", "critHigh")],
      ELECTROLYTES: [r("K+", "5.7 mmol/L", "3.5–5.1 mmol/L", "high"), r("Na+", "134 mmol/L", "136–145 mmol/L", "low")],
      CBC: [r("Hb", "11.2 g/dL", "13.5–17.5 g/dL", "low")],
      PLT_SMEAR: PLT_N(230),
      UA: [r("UA", "Protein 2+, granular casts", "Negative", "abnormal")],
      GLUCOSE_HBA1C: FBS_N(95),
      COAG_PANEL: INR_N(),
      GAS_LACTATE: LAC_N("1.7"),
      LFT_BILIRUBIN: ALT_N(23),
      PANCREAS_ENZYME: LIP_N(27),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบ Creatinine (4.2), BUN (68) และ K⁺ (5.7) แล้วรีบแจ้งแพทย์ผู้ดูแลเพื่อประเมินไตและสมดุลเกลือแร่",
          en: "Verify creatinine (4.2), BUN (68) and K⁺ (5.7), then call the attending doctor promptly about kidney function and electrolytes.",
        },
        explanation: {
          th: "ถูกต้อง ค่าไตสูงมากร่วมกับโพแทสเซียมสูง ต้องทวนสอบและรายงานทันที",
          en: "Correct. Very high kidney values plus raised potassium: verify and report now.",
        },
      },
      {
        correct: false,
        text: {
          th: "เก็บผลไตไว้รายงานพร้อมใบตรวจประจำเดือนสัปดาห์หน้า",
          en: "Keep the kidney results for next week's monthly report.",
        },
        explanation: {
          th: "ล่าช้าเกินไป ผลผิดปกติสูงต้องรายงานทันที",
          en: "Far too slow. Markedly abnormal results are reported now.",
        },
      },
      {
        correct: false,
        text: {
          th: "รายงานว่าผลปกติ เพราะน้ำตาลอยู่ที่ 95 mg/dL",
          en: "Report the results as normal because glucose is 95 mg/dL.",
        },
        explanation: {
          th: "ไม่ถูกต้อง ต้องรายงานค่าไตและเกลือแร่ที่ผิดปกติตามจริง",
          en: "Wrong. The abnormal kidney and electrolyte values must be reported.",
        },
      },
      {
        correct: false,
        text: {
          th: "ลดค่า Creatinine ในระบบชั่วคราว ให้ดูไม่น่ากังวลก่อนพบแพทย์",
          en: "Temporarily lower the creatinine in the system so it looks less alarming.",
        },
        explanation: {
          th: "ผิดจรรยาบรรณวิชาชีพ ห้ามแก้ไขค่าผลตรวจเด็ดขาด",
          en: "A breach of ethics. Results are never altered.",
        },
      },
    ],
    call: { kind: "critical", recipient: { th: "แพทย์อายุรกรรมเวร", en: "On-call internist" }, analytes: ["Cr 4.2", "BUN 68"] },
  },
  {
    id: 9,
    code: "HEMOL",
    specimenId: "SP-2612-0342",
    severity: "critical",
    condition: { th: "เม็ดเลือดแดงแตกเฉียบพลัน", en: "Acute hemolysis" },
    title: { th: "ตัวเหลือง ตาเหลือง และปัสสาวะสีเข้ม", en: "Jaundice and dark urine after rapid pallor" },
    patient: { sex: "F", age: 29, ward: { th: "ห้องฉุกเฉิน", en: "Emergency room" } },
    symptoms: {
      th: "อ่อนเพลียมาก ตาเหลือง ตัวเหลือง และปัสสาวะสีแดงเข้มคล้ายน้ำชาภายใน 2 วัน หลังมีไข้และทานยาบางชนิด",
      en: "Severe fatigue, yellow eyes and skin, and tea-coloured urine within 2 days of a fever and starting a new medication.",
    },
    skin: "jaundiced",
    marks: ["icteric-eyes", "pale-face"],
    specimen: "urine-tea",
    vitals: { t: 37.8, hr: 116, bp: "104/66", rr: 22, spo2: 97, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 100,
        y: 36,
        label: { th: "ตาเหลือง ตัวเหลือง", en: "Scleral icterus" },
        detail: {
          th: "ควรตรวจ Bilirubin & LFT ร่วมกับ CBC และ UA เพื่อประเมินบิลิรูบินและภาวะซีด",
          en: "Order Bilirubin & LFT with CBC and UA to assess bilirubin and anemia.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 190,
        label: { th: "ปัสสาวะสีน้ำชา", en: "Tea-coloured urine" },
        detail: {
          th: "เม็ดเลือดแดงแตกปล่อยฮีโมโกลบินออกมาในปัสสาวะ UA ช่วยยืนยัน",
          en: "Hemolysis spills hemoglobin into the urine. UA confirms it.",
        },
      },
    ],
    recommendedTests: ["LFT_BILIRUBIN", "CBC", "UA"],
    results: {
      LFT_BILIRUBIN: [
        r("T. Bilirubin", "6.4 mg/dL", "0.2–1.2 mg/dL", "critHigh"),
        r("AST / ALT", "58 / 36 U/L", "7–45 U/L", "high"),
      ],
      CBC: [r("Hb", "6.6 g/dL", "12.0–16.0 g/dL", "critLow"), r("Hct", "20.1 %", "36.0–46.0 %", "critLow")],
      UA: [r("UA", "Blood 3+, bilirubin 2+, dark", "Negative", "critAbnormal")],
      PLT_SMEAR: PLT_N(248),
      RENAL_PANEL: CR_N("1.1", "0.6–1.2 mg/dL"),
      GLUCOSE_HBA1C: FBS_N(90),
      ELECTROLYTES: K_N("4.6"),
      COAG_PANEL: INR_N(),
      GAS_LACTATE: LAC_N("1.8"),
      PANCREAS_ENZYME: LIP_N(25),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบ Bilirubin สูงมาก (6.4), Hb ต่ำวิกฤต (6.6) และผล UA แล้วรีบแจ้งแพทย์ผู้ดูแลทันที",
          en: "Verify the very high bilirubin (6.4), critical Hb (6.6) and the UA, then call the attending doctor immediately.",
        },
        explanation: {
          th: "ถูกต้อง บิลิรูบินสูงมากร่วมกับ Hb วิกฤตและปัสสาวะผิดปกติ ต้องทวนสอบและแจ้งทันที",
          en: "Correct. Very high bilirubin with critical Hb and abnormal urine: verify and call now.",
        },
      },
      {
        correct: false,
        text: { th: "รายงานว่าผลปกติ เพราะ Creatinine ยังอยู่ที่ 1.1", en: "Report everything as normal because creatinine is 1.1." },
        explanation: {
          th: "ไม่ถูกต้อง ค่าไตปกติไม่ได้แปลว่า Hb และ Bilirubin ปกติ",
          en: "Wrong. Normal kidney function says nothing about Hb or bilirubin.",
        },
      },
      {
        correct: false,
        text: { th: "เก็บไว้รายงานตอนเช้า ไม่แจ้งช่วงเวรดึก", en: "Hold it for the morning report and stay quiet overnight." },
        explanation: {
          th: "ไม่เหมาะสม Hb และ Bilirubin ที่ผิดปกติชัดเจนควรรายงานทันที",
          en: "Not appropriate. Clearly abnormal Hb and bilirubin are reported now.",
        },
      },
      {
        correct: false,
        text: { th: "ลบผลปัสสาวะสีเข้มทิ้ง เพราะคิดว่าแค่ดื่มน้ำน้อย", en: "Delete the dark-urine result, assuming she just drank too little." },
        explanation: {
          th: "ไม่ถูกต้อง ต้องรายงานผลตรวจจริงตามมาตรฐานวิชาชีพ",
          en: "Wrong. Actual results are reported, by professional standard.",
        },
      },
    ],
    call: {
      kind: "critical",
      recipient: { th: "แพทย์เวร ER", en: "ER physician" },
      analytes: ["Hb 6.6", "TBil 6.4"],
    },
  },
  {
    id: 10,
    code: "LIVER",
    specimenId: "SP-2612-0386",
    severity: "critical",
    condition: { th: "ตับวาย / ซึมจากตับ", en: "Hepatic failure" },
    title: { th: "ตัวเหลืองจัด ซึมสับสน และเลือดออกง่าย", en: "Deep jaundice, confusion and easy bleeding" },
    patient: { sex: "M", age: 54, ward: { th: "อายุรกรรม", en: "Medical ward" } },
    symptoms: {
      th: "มีโรคตับเรื้อรัง คืนนี้ซึมสับสน พูดไม่ชัด ตาเหลืองตัวเหลืองชัดเจน และมีเลือดออกซึมตามไรฟันและจุดเจาะเลือด",
      en: "Known chronic liver disease. Tonight he is confused with slurred speech, deeply yellow, and oozing blood from his gums and venepuncture sites.",
    },
    skin: "deep-jaundice",
    marks: ["liver", "confusion", "gum-bleed", "icteric-eyes"],
    specimen: "blood-icteric",
    vitals: { t: 37.4, hr: 102, bp: "98/60", rr: 20, spo2: 95, rhythm: "sinus" },
    hotspots: [
      {
        id: "a",
        x: 82,
        y: 140,
        label: { th: "ตับ / ตัวเหลืองจัด", en: "Liver, deep jaundice" },
        detail: {
          th: "ควรตรวจ Bilirubin & LFT, PT/INR และ Blood Gas & Lactate เพื่อประเมินตับและการแข็งตัวของเลือด",
          en: "Order Bilirubin & LFT, PT/INR and Blood Gas & Lactate for liver function and clotting.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 50,
        label: { th: "เลือดออกตามไรฟัน", en: "Gum bleeding" },
        detail: {
          th: "ตับสร้างโปรตีนแข็งตัวของเลือดได้น้อยลง PT/INR ช่วยประเมิน",
          en: "A failing liver makes fewer clotting factors. PT/INR measures the effect.",
        },
      },
    ],
    recommendedTests: ["LFT_BILIRUBIN", "COAG_PANEL", "GAS_LACTATE"],
    results: {
      LFT_BILIRUBIN: [
        r("T. Bilirubin", "9.8 mg/dL", "0.2–1.2 mg/dL", "critHigh"),
        r("AST / ALT", "215 / 148 U/L", "7–45 U/L", "high"),
      ],
      COAG_PANEL: [r("PT / INR", "29.4 s / INR 2.9", "INR 0.8–1.2", "critHigh"), r("aPTT", "52.0 s", "25.0–38.0 s", "high")],
      GAS_LACTATE: [r("Lactate", "3.4 mmol/L", "0.5–2.0 mmol/L", "critHigh")],
      CBC: [r("Platelet", "78 ×10³/µL", "150–450 ×10³/µL", "low")],
      RENAL_PANEL: CR_N("1.3"),
      GLUCOSE_HBA1C: FBS_N(76),
      UA: [r("UA", "Bilirubin 3+", "Negative", "abnormal")],
      ELECTROLYTES: K_N("3.9"),
      PLT_SMEAR: [r("Platelet", "78 ×10³/µL", "150–450 ×10³/µL", "low")],
      PANCREAS_ENZYME: LIP_N(28),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบ Bilirubin สูงมาก, INR 2.9 และ Lactate แล้วรีบแจ้งแพทย์ทันทีเพื่อประเมินตับและความเสี่ยงเลือดออก",
          en: "Verify the very high bilirubin, INR 2.9 and lactate, then call the doctor immediately about liver failure and bleeding risk.",
        },
        explanation: {
          th: "ถูกต้อง บิลิรูบินสูงมาก INR สูง ร่วมกับซึมสับสนและเลือดออกง่าย ต้องทวนสอบและแจ้งทันที",
          en: "Correct. Very high bilirubin and INR with confusion and bleeding: verify and call now.",
        },
      },
      {
        correct: false,
        text: { th: "รอผู้ป่วยตื่นเต็มที่ก่อน แล้วค่อยรายงานในอีก 8 ชั่วโมง", en: "Wait until he's fully awake and report in 8 hours." },
        explanation: {
          th: "ช้าเกินไป ผู้ป่วยซึมสับสนและผลผิดปกติชัดเจน ต้องแจ้งทันที",
          en: "Too slow. A confused patient with clearly abnormal results needs a call now.",
        },
      },
      {
        correct: false,
        text: { th: "ปรับลดค่า INR ในระบบให้ดูเหมือนปกติ", en: "Lower the INR in the system so clotting looks normal." },
        explanation: { th: "ผิดจรรยาบรรณวิชาชีพ ห้ามแก้ไขค่าผลตรวจเด็ดขาด", en: "A breach of ethics. Results are never altered." },
      },
      {
        correct: false,
        text: {
          th: "รายงานเฉพาะโซเดียมและโพแทสเซียม ไม่แจ้งบิลิรูบินและ INR",
          en: "Report only sodium and potassium, leaving out bilirubin and INR.",
        },
        explanation: { th: "ไม่ครบถ้วน ต้องรายงานค่าผิดปกติอย่างชัดเจน", en: "Incomplete. Abnormal values must be reported clearly." },
      },
    ],
    call: {
      kind: "critical",
      recipient: { th: "แพทย์อายุรกรรมเวร", en: "On-call internist" },
      analytes: ["TBil 9.8", "INR 2.9"],
    },
  },
  {
    id: 11,
    code: "HYPOX",
    specimenId: "SP-2612-0419",
    severity: "critical",
    condition: { th: "ขาดออกซิเจน / CO", en: "Hypoxia / CO exposure" },
    title: { th: "ปวดศีรษะ เวียนศีรษะ หายใจขัด หลังอยู่ในห้องปิดกับเครื่องปั่นไฟ", en: "Headache, dizziness, breathlessness after a closed room with a generator" },
    patient: { sex: "M", age: 37, ward: { th: "ER STAT", en: "ER resus" } },
    symptoms: {
      th: "ปวดศีรษะรุนแรง คลื่นไส้ เวียนศีรษะ หายใจขัด หลังทำงานใกล้เครื่องปั่นไฟในพื้นที่อับอากาศ อ่อนแรงและสับสนเล็กน้อย",
      en: "Severe headache, nausea, dizziness and shortness of breath after working near a generator in an enclosed space. Weak and slightly confused.",
    },
    skin: "normal",
    marks: ["lungs", "confusion"],
    specimen: "abg-syringe",
    vitals: { t: 36.7, hr: 112, bp: "128/80", rr: 26, spo2: 99, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 100,
        y: 112,
        label: { th: "หายใจขัดในที่อับอากาศ", en: "Breathless, enclosed space" },
        detail: {
          th: "ควรตรวจ Blood Gas & Lactate และ CBC เร่งด่วน SpO₂ ที่ปกติอาจหลอกตาในพิษ CO",
          en: "Blood Gas & Lactate and CBC STAT. A normal SpO₂ can be falsely reassuring in CO poisoning.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 26,
        label: { th: "ปวดศีรษะ สับสน", en: "Headache, confusion" },
        detail: {
          th: "เฝ้าระวังเนื้อเยื่อขาดออกซิเจน ดูการเปลี่ยนแปลงของ Lactate/Blood Gas",
          en: "Watch for tissue hypoxia through lactate and blood-gas changes.",
        },
      },
    ],
    recommendedTests: ["GAS_LACTATE", "CBC"],
    results: {
      GAS_LACTATE: [
        r("Lactate", "4.6 mmol/L", "0.5–2.0 mmol/L", "critHigh"),
        r("pH / pO2", "pH 7.29 / pO₂ 68", "pH 7.35–7.45", "critLow"),
      ],
      CBC: [n("Hb", "14.8 g/dL", "13.5–17.5 g/dL"), n("WBC", "10.2 ×10³/µL", "4.5–11.0 ×10³/µL")],
      PLT_SMEAR: PLT_N(252),
      RENAL_PANEL: CR_N("1.0"),
      GLUCOSE_HBA1C: [r("FBS", "106 mg/dL", "70–99 mg/dL", "high")],
      UA: UA_NEG,
      ELECTROLYTES: K_N("4.1"),
      COAG_PANEL: INR_N("1.0"),
      LFT_BILIRUBIN: ALT_N(24),
      PANCREAS_ENZYME: LIP_N(29),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบผล Blood Gas และ Lactate (4.6) ทันที แล้วรีบแจ้งแพทย์ฉุกเฉินเพื่อประเมินภาวะขาดออกซิเจน",
          en: "Verify the blood gas and lactate (4.6) now and call the ER doctor urgently about hypoxia.",
        },
        explanation: {
          th: "ถูกต้อง Lactate วิกฤตร่วมกับ Blood Gas ผิดปกติในผู้ป่วยที่หายใจขัดหลังอยู่ในที่อับอากาศ ต้องรายงานทันที",
          en: "Correct. Critical lactate and abnormal blood gas after an enclosed-space exposure need an immediate call.",
        },
      },
      {
        correct: false,
        text: { th: "รายงานว่าผลปกติ เพราะ Hb อยู่ที่ 14.8", en: "Report it as normal because Hb is 14.8." },
        explanation: {
          th: "ไม่ถูกต้อง Hb ปกติไม่ได้แปลว่า Blood Gas และ Lactate ปกติ",
          en: "Wrong. A normal Hb says nothing about the blood gas or lactate.",
        },
      },
      {
        correct: false,
        text: { th: "รอให้ผู้ป่วยหายเวียนศีรษะเองก่อน แล้วค่อยส่งผล", en: "Wait for the dizziness to pass before releasing results." },
        explanation: { th: "ไม่เหมาะสม ผลฉุกเฉินต้องรายงานทันที", en: "Not appropriate. Emergency results are released now." },
      },
      {
        correct: false,
        text: { th: "เก็บตัวอย่างไว้ ไม่เปิดดูค่า Lactate จนหมดเวร", en: "Shelve the sample and don't look at the lactate until the shift ends." },
        explanation: { th: "ไม่ถูกต้อง ต้องตรวจสอบและรายงานผลตามมาตรฐาน", en: "Wrong. Results are checked and reported by standard." },
      },
    ],
    call: {
      kind: "critical",
      recipient: { th: "แพทย์เวร ER", en: "ER physician" },
      analytes: ["Lac 4.6", "pH 7.29"],
    },
  },
  {
    id: 12,
    code: "PANC",
    specimenId: "SP-2612-0452",
    severity: "high",
    condition: { th: "ตับอ่อนอักเสบ", en: "Acute pancreatitis" },
    title: { th: "ปวดท้องรุนแรงทะลุหลัง อาเจียน และขาดน้ำ", en: "Severe pain through to the back, vomiting, dehydration" },
    patient: { sex: "M", age: 42, ward: { th: "ห้องฉุกเฉิน", en: "Emergency room" } },
    symptoms: {
      th: "ปวดจุกเสียดรุนแรงท้องส่วนบนร้าวไปกลางหลังหลังมื้ออาหารมัน อาเจียนหลายครั้งจนดื่มน้ำไม่ได้ และขาดน้ำชัดเจน",
      en: "Severe upper-abdominal pain boring through to the back after a fatty meal. Vomiting so often he can't keep water down. Clearly dehydrated.",
    },
    skin: "normal",
    marks: ["epigastric"],
    specimen: "serum-lipemic",
    vitals: { t: 37.9, hr: 114, bp: "104/68", rr: 22, spo2: 97, rhythm: "tachy" },
    hotspots: [
      {
        id: "a",
        x: 100,
        y: 140,
        label: { th: "ปวดท้องส่วนบนร้าวไปหลัง", en: "Epigastric pain to the back" },
        detail: {
          th: "ควรตรวจ Amylase & Lipase ร่วมกับ Creatinine & BUN และ CBC",
          en: "Order Amylase & Lipase with Creatinine & BUN and CBC.",
        },
      },
      {
        id: "b",
        x: 100,
        y: 50,
        label: { th: "อาเจียนซ้ำ ขาดน้ำ", en: "Vomiting, dehydration" },
        detail: {
          th: "อาเจียนต่อเนื่องทำให้ขาดน้ำ เลือดเข้มข้นขึ้น และกระทบค่าไต",
          en: "Persistent vomiting concentrates the blood and strains the kidneys.",
        },
      },
    ],
    recommendedTests: ["PANCREAS_ENZYME", "RENAL_PANEL", "CBC"],
    results: {
      PANCREAS_ENZYME: [r("Lipase", "685 U/L", "13–60 U/L", "critHigh"), r("Amylase", "510 U/L", "28–100 U/L", "critHigh")],
      RENAL_PANEL: [r("Creatinine", "1.5 mg/dL", "0.7–1.3 mg/dL", "high"), r("BUN", "29 mg/dL", "7–20 mg/dL", "high")],
      CBC: [
        r("Hct", "49.5 %", "40.0–50.0 %", "high", { th: "เลือดเข้มข้น", en: "hemoconcentrated" }),
        r("WBC", "13.6 ×10³/µL", "4.5–11.0 ×10³/µL", "high"),
      ],
      UA: [r("UA", "Ketone 2+, SG 1.030", "Negative", "abnormal", { th: "เข้มข้น", en: "concentrated" })],
      GLUCOSE_HBA1C: [r("FBS", "146 mg/dL", "70–99 mg/dL", "high")],
      ELECTROLYTES: K_N("3.7"),
      COAG_PANEL: INR_N(),
      GAS_LACTATE: LAC_N("2.0"),
      LFT_BILIRUBIN: ALT_N(42),
      PLT_SMEAR: PLT_N(262),
    },
    choices: [
      {
        correct: true,
        text: {
          th: "ทวนสอบ Lipase/Amylase ที่สูงมาก พร้อมค่าไตและเม็ดเลือด แล้วรีบแจ้งแพทย์เวรเพื่อประเมินตับอ่อนอักเสบและภาวะขาดน้ำ",
          en: "Verify the very high lipase/amylase together with kidney and blood counts, then call the doctor promptly about pancreatitis and dehydration.",
        },
        explanation: {
          th: "ถูกต้อง Lipase และ Amylase สูงมากร่วมกับปวดท้องร้าวไปหลังและขาดน้ำ ต้องทวนสอบและรายงานทันที",
          en: "Correct. Very high lipase and amylase with pain to the back and dehydration: verify and report now.",
        },
      },
      {
        correct: false,
        text: {
          th: "ลดค่า Lipase ลงครึ่งหนึ่ง เพราะผู้ป่วยยังอดอาหารไม่ครบ 12 ชั่วโมง",
          en: "Halve the lipase value because he hasn't fasted for 12 hours.",
        },
        explanation: { th: "ไม่ถูกต้อง ห้ามปรับค่าผลตรวจจริงเด็ดขาด", en: "Wrong. Real results are never adjusted." },
      },
      {
        correct: false,
        text: {
          th: "เก็บไว้จนเข้าเวรเช้า เพราะอาการปวดท้องมักดีขึ้นเองหลังพัก",
          en: "Hold it for the morning shift; abdominal pain usually settles with rest.",
        },
        explanation: {
          th: "ไม่เหมาะสม ปวดท้องเฉียบพลันที่มีเอนไซม์ตับอ่อนสูงมากต้องรายงานทันที",
          en: "Not appropriate. Acute pain with very high pancreatic enzymes is reported now.",
        },
      },
      {
        correct: false,
        text: { th: "รายงานว่าผลปกติทั้งหมด เพราะโพแทสเซียมยังปกติ", en: "Report everything as normal because potassium is fine." },
        explanation: {
          th: "ไม่ถูกต้อง ต้องรายงานเอนไซม์ตับอ่อนและค่าที่ผิดปกติอย่างชัดเจน",
          en: "Wrong. Pancreatic enzymes and other abnormal values must be reported.",
        },
      },
    ],
    call: {
      kind: "urgent",
      recipient: { th: "แพทย์เวร ER", en: "ER physician" },
      analytes: ["Lipase 685", "Amylase 510"],
    },
  },
];

export const CASE_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c])) as Record<number, ClinicalCase>;

