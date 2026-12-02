# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, client-side only (no backend). User asked for "Next.js or any modern tech stack".

## Users

Two audiences, weighted equally:

- **Admissions reviewers** (committee / interviewers for the Medical Technology program, Faculty of Allied Health Sciences, Thammasat University) evaluating the author's portfolio. They play one shift in a few minutes and judge credibility, clinical-lab understanding, and craft.
- **Learners** (high-school applicants, MT students) practising lab-test selection, reading reference ranges, and critical-value reporting.

## Product Purpose

A night-shift clinical laboratory simulator. The player checks in, receives 5 non-repeating cases drawn from a bank of 12, and for each case works a 3-step workflow: order lab tests → read analyzer results against reference ranges → choose the correct professional action. A free simulator lets anyone drag lab parameters and see Normal / Abnormal / Critical classification with suggested follow-up tests. A glossary explains abbreviations.

Success: a reviewer finishes a shift and comes away convinced the author understands what a medical technologist actually does (verify specimens, recognise critical values, report promptly and honestly).

## Positioning

It's about the lab bench, not the bedside: the player plays the medical technologist (not the doctor), and the core lesson is critical-value verification and reporting ethics.

## Operating Context

Played in a browser on a laptop, or on a phone when it's shared from a portfolio link. Sessions are short (5–8 minutes per shift). Each case is timed (75 s; the timer pauses while the analyzer runs).

## Capabilities and Constraints

- 12 clinical cases, 10 orderable test panels, 13 glossary entries, 7 simulator parameters with presets (content source: original prototype `ข้อความ.txt`).
- Scoring: order quality +20/+10/+5; correct action 60 + speed bonus (timeLeft × 0.25); wrong action 10; timeout 20.
- Bilingual: Thai default, English toggle; all case content in both languages.
- History: player's own past shifts stored locally in the browser (no fictional roster).
- Sound cues via Web Audio, mutable.

## Evidence on Hand

Clinical content in the original prototype. No testimonials, institutional endorsement, or real patient data; do not fabricate any. Do not use Thammasat branding/logos (it's a personal portfolio, not an official university product).

## Product Principles

1. Clinical truth over spectacle: values, ranges, and explanations stay accurate.
2. The technologist's ethics are the win condition: never alter results; verify, then report critical values immediately.
3. Readable under pressure: the timer adds tension, but results stay scannable.
4. A reviewer should understand it in 10 seconds, in either language.

## Accessibility & Inclusion

Keyboard operable, respects reduced motion, status never conveyed by colour alone (text labels on every flag).
