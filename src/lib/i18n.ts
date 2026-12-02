import type { L, Locale } from "./types";

const S = {
  appName: { th: "MedTech Pulse", en: "MedTech Pulse" },
  appTag: { th: "เวรดึกห้องแล็บ", en: "Lab night shift" },
  station: { th: "สถานี MT-04", en: "Station MT-04" },
  analyzerOnline: { th: "เครื่องวิเคราะห์พร้อม", en: "Analyzer online" },

  navShift: { th: "เข้าเวร", en: "Shift" },
  navSim: { th: "จำลองค่าแล็บ", en: "Simulator" },
  navGlossary: { th: "คำย่อ", en: "Glossary" },
  soundOn: { th: "เปิดเสียง", en: "Sound on" },
  soundOff: { th: "ปิดเสียง", en: "Sound off" },
  langSwitch: { th: "English", en: "ภาษาไทย" },

  // check-in
  checkinTitle: { th: "ลงชื่อเข้าเวรดึก", en: "Sign in for the night shift" },
  checkinLede: {
    th: "คุณคือนักเทคนิคการแพทย์เวรดึก รับ 5 เคสจากคลัง 12 เคส สั่งตรวจ อ่านผล และตัดสินใจรายงานค่าวิกฤตให้ทันเวลา",
    en: "You're the medical technologist on nights. Take 5 cases from a bank of 12: order the right tests, read the results, and make the call on critical values in time.",
  },
  fieldName: { th: "ชื่อผู้เข้าเวร", en: "Your name" },
  fieldNamePh: { th: "เช่น นศ.ทนพ. พิมพ์ชนก", en: "e.g. Pimchanok S." },
  fieldRole: { th: "ตำแหน่ง / แผนก", en: "Role / bench" },
  startShift: { th: "เริ่มเวร 23:30", en: "Start shift at 23:30" },
  howItWorks: { th: "ขั้นตอนในแต่ละเคส", en: "Each case, three steps" },
  step1: { th: "สั่งตรวจ", en: "Order" },
  step1d: { th: "เลือกรายการตรวจจากอาการและภาพทางคลินิก", en: "Pick the panels the presentation calls for" },
  step2: { th: "อ่านผล", en: "Read" },
  step2d: { th: "เทียบค่าอ้างอิง หาค่าผิดปกติและค่าวิกฤต", en: "Compare to reference ranges, spot critical values" },
  step3: { th: "ตัดสินใจ", en: "Call" },
  step3d: { th: "เลือกแนวทางที่ถูกต้องตามวิชาชีพ ลงบันทึกการแจ้ง", en: "Choose the professional action; it goes in your call log" },
  perCase: { th: "เวลา 75 วินาทีต่อเคส · นาฬิกาหยุดระหว่างเครื่องวิเคราะห์ทำงาน", en: "75 seconds per case · the clock pauses while the analyzer runs" },

  caseBank: { th: "คลังเคส", en: "Case bank" },
  caseBankHint: { th: "กดเคสเพื่อฝึกเคสเดียว", en: "Pick a case to practise it alone" },
  practice: { th: "ฝึกเคสนี้", en: "Practise" },
  seen: { th: "เคยทำ", en: "seen" },
  history: { th: "บันทึกเวรของคุณ", en: "Your shift history" },
  historyEmpty: { th: "ยังไม่มีบันทึกเวร เริ่มเวรแรกได้เลย ผลจะเก็บไว้ในเบราว์เซอร์นี้", en: "No shifts yet. Your results will be saved in this browser after your first shift." },
  best: { th: "คะแนนสูงสุด", en: "Best" },
  clearHistory: { th: "ล้างบันทึก", en: "Clear history" },
  confirmClear: { th: "ยืนยันล้าง", en: "Confirm clear" },

  // shift bar
  shiftClock: { th: "นาฬิกาเวร", en: "Shift clock" },
  caseOf: { th: "เคส", en: "Case" },
  score: { th: "คะแนน", en: "Score" },
  timeLeft: { th: "เวลาคงเหลือ", en: "Time left" },
  paused: { th: "หยุดชั่วคราว", en: "paused" },
  reroll: { th: "สลับเคส", en: "Swap case" },
  endShift: { th: "ออกจากเวร", en: "Leave shift" },
  confirmLeave: { th: "ยืนยันออก (ผลเวรนี้จะไม่ถูกบันทึก)", en: "Confirm leave (this shift won't be saved)" },

  // patient
  patient: { th: "ผู้ป่วย", en: "Patient" },
  yrs: { th: "ปี", en: "y" },
  female: { th: "หญิง", en: "F" },
  male: { th: "ชาย", en: "M" },
  complaint: { th: "อาการสำคัญ", en: "Presenting complaint" },
  bodyMap: { th: "แผนผังร่างกาย", en: "Body map" },
  bodyMapHint: { th: "แตะหมุดเพื่อดูข้อสังเกตทางคลินิก", en: "Tap a pin for the clinical finding" },
  specimen: { th: "สิ่งส่งตรวจ", en: "Specimen" },
  vitals: { th: "สัญญาณชีพ", en: "Vitals" },
  sevModerate: { th: "เฝ้าระวัง", en: "Watch" },
  sevHigh: { th: "ด่วน", en: "Urgent" },
  sevCritical: { th: "วิกฤต", en: "Critical" },

  // workflow
  orderTitle: { th: "เลือกรายการตรวจ", en: "Order panels" },
  orderHint: { th: "เลือกเฉพาะที่จำเป็น สั่งเกินมากเสียคะแนนความตรงประเด็น", en: "Order what the case needs; over-ordering costs relevance points" },
  orderNone: { th: "เลือกอย่างน้อย 1 รายการก่อนส่งตรวจ", en: "Select at least one panel before running" },
  selected: { th: "รายการ", en: "selected" },
  runAnalysis: { th: "ส่งตรวจ", en: "Run analysis" },
  analyzing: { th: "กำลังวิเคราะห์", en: "Analyzing" },
  stageScan: { th: "สแกนบาร์โค้ดและตรวจคุณภาพสิ่งส่งตรวจ", en: "Scanning barcodes, checking specimen quality" },
  stageRun: { th: "วิเคราะห์บนเครื่องอัตโนมัติ", en: "Running on the automated analyzer" },
  stageVerify: { th: "เทียบค่าอ้างอิงและค่าวิกฤต", en: "Checking reference and critical limits" },
  resultsTitle: { th: "ผลการตรวจ", en: "Results" },
  colTest: { th: "รายการ", en: "Test" },
  colResult: { th: "ผล", en: "Result" },
  colRef: { th: "ค่าอ้างอิง", en: "Reference" },
  colFlag: { th: "สถานะ", en: "Flag" },
  orderFull: { th: "สั่งตรวจตรงประเด็น", en: "On-target order" },
  orderPartial: { th: "สั่งตรวจบางส่วน", en: "Partly on target" },
  orderMiss: { th: "พลาดรายการหลัก", en: "Missed key panels" },
  recommendedWere: { th: "รายการหลักของเคสนี้", en: "Key panels for this case" },
  keyPanel: { th: "รายการหลัก", en: "key" },
  extraPanel: { th: "เกินจำเป็น", en: "extra" },
  notOrdered: { th: "ไม่ได้สั่ง", en: "not ordered" },
  actionTitle: { th: "เลือกแนวทางปฏิบัติ", en: "Make the call" },
  actionHint: { th: "กดตัวเลข 1–4 บนคีย์บอร์ดได้", en: "Keys 1–4 work too" },
  correct: { th: "ถูกต้องตามหลักวิชาชีพ", en: "Correct call" },
  incorrect: { th: "ยังไม่ใช่แนวทางที่เหมาะสม", en: "Not the right call" },
  timeout: { th: "หมดเวลา", en: "Time's up" },
  rightAnswer: { th: "แนวทางที่ถูกต้อง", en: "The right call" },
  nextCase: { th: "เคสถัดไป", en: "Next case" },
  toReport: { th: "ดูรายงานสิ้นเวร", en: "End-of-shift report" },
  pts: { th: "คะแนน", en: "pts" },
  breakdownOrder: { th: "การสั่งตรวจ", en: "Ordering" },
  breakdownCall: { th: "การตัดสินใจ", en: "Decision" },
  breakdownSpeed: { th: "โบนัสความเร็ว", en: "Speed bonus" },

  // flags
  fNormal: { th: "ปกติ", en: "Normal" },
  fLow: { th: "ต่ำ", en: "Low" },
  fHigh: { th: "สูง", en: "High" },
  fCritLow: { th: "ต่ำวิกฤต", en: "Critical low" },
  fCritHigh: { th: "สูงวิกฤต", en: "Critical high" },
  fAbnormal: { th: "ผิดปกติ", en: "Abnormal" },
  fCritAbnormal: { th: "ผิดปกติวิกฤต", en: "Critical" },

  // call log
  unnamed: { th: "นทพ. เวรดึก (ไม่ระบุชื่อ)", en: "Night technologist (unnamed)" },
  logCopy: { th: "สำเนา 2 · ส่งเวร", en: "Copy 2 · handover" },
  tally: { th: "สรุปท้ายสมุด", en: "Log tally" },
  callLog: { th: "สมุดบันทึกการแจ้งผล", en: "Call log" },
  callLogEmpty: { th: "ยังไม่มีการแจ้งผลในเวรนี้", en: "No calls logged this shift yet" },
  stampCritical: { th: "แจ้งค่าวิกฤตแล้ว", en: "Critical value called" },
  stampUrgent: { th: "รายงานด่วนแล้ว", en: "Urgent report sent" },
  readBack: { th: "ทวนซ้ำ", en: "read back" },
  to: { th: "ถึง", en: "to" },
  logMissed: { th: "ไม่ได้แจ้ง", en: "not called" },
  logWrong: { th: "ตัดสินใจผิด", en: "wrong call" },
  logTimeout: { th: "หมดเวลา", en: "timed out" },
  logBy: { th: "ผู้แจ้ง", en: "by" },

  // report
  reportTitle: { th: "รายงานสิ้นเวร", en: "End-of-shift report" },
  reportSigned: { th: "ส่งเวร 07:00", en: "Handed over at 07:00" },
  total: { th: "คะแนนรวม", en: "Total" },
  correctCalls: { th: "ตัดสินใจถูก", en: "Correct calls" },
  criticalCalled: { th: "ค่าวิกฤตที่แจ้ง", en: "Criticals called" },
  grade: { th: "ผลประเมิน", en: "Rating" },
  gradeA: { th: "ดีเยี่ยม", en: "Excellent" },
  gradeB1: { th: "ดีมาก", en: "Very good" },
  gradeB: { th: "ผ่านเกณฑ์", en: "Pass" },
  gradeC: { th: "กำลังพัฒนา", en: "Developing" },
  perCaseReview: { th: "ทบทวนรายเคส", en: "Case-by-case review" },
  yourOrder: { th: "คุณสั่ง", en: "You ordered" },
  newShift: { th: "เริ่มเวรใหม่", en: "Start a new shift" },
  backToCheckin: { th: "กลับหน้าลงชื่อ", en: "Back to sign-in" },
  practiceDone: { th: "จบการฝึกเคสเดียว", en: "Single-case practice complete" },

  // simulator
  simTitle: { th: "จำลองค่าผลตรวจ", en: "Lab value simulator" },
  simLede: {
    th: "เลื่อนค่าแต่ละรายการเพื่อดูว่าค่าไหนปกติ ผิดปกติ หรือวิกฤต และควรตรวจอะไรต่อ",
    en: "Drag any analyte to see where it falls (normal, abnormal or critical) and what you'd test next.",
  },
  presets: { th: "สถานการณ์ตัวอย่าง", en: "Scenarios" },
  simAllNormal: { th: "ทุกค่าอยู่ในช่วงอ้างอิง", en: "Everything is within reference range" },
  simFindings: { th: "ค่าผิดปกติ", en: "Abnormal findings" },
  simCritical: { th: "มีค่าวิกฤต ต้องแจ้งแพทย์ทันที", en: "Critical value present: call the doctor now" },
  simReview: { th: "มีค่าผิดปกติ ควรทบทวน", en: "Abnormal: review" },
  simNormalTag: { th: "อยู่ในเกณฑ์", en: "Within range" },
  followUp: { th: "ตรวจติดตามที่แนะนำ", en: "Suggested follow-up" },
  refRange: { th: "ช่วงอ้างอิง", en: "Reference" },
  critZone: { th: "วิกฤต", en: "Critical" },

  // glossary
  glossaryTitle: { th: "คลังคำย่อแล็บ", en: "Lab glossary" },
  glossarySearch: { th: "ค้นหา เช่น CBC, INR, Lactate", en: "Search, e.g. CBC, INR, lactate" },
  glossaryNone: { th: "ไม่พบคำที่ค้นหา", en: "No matching terms" },
  close: { th: "ปิด", en: "Close" },

  footer: {
    th: "โปรเจกต์พอร์ตโฟลิโอส่วนตัว · เคสทั้งหมดเป็นสถานการณ์จำลองเพื่อการศึกษา ไม่ใช่ข้อมูลผู้ป่วยจริง",
    en: "Personal portfolio project · all cases are simulated for education, not real patient data",
  },
} satisfies Record<string, L>;

export type StringKey = keyof typeof S;

export function t(locale: Locale, key: StringKey): string {
  return S[key][locale];
}

export function tl(locale: Locale, value: L): string {
  return value[locale];
}
