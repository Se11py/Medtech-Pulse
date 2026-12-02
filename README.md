# MedTech Pulse

A night-shift clinical laboratory simulator. You play the medical technologist on nights: take 5 cases from a bank of 12, order the right lab panels, read results against reference ranges, and make the call on critical values before the clock runs out. Every call you make is written into a critical-value call log, and that log becomes your end-of-shift report.

Thai by default, with a full English toggle. All cases are simulated for education; none of it is real patient data.

## Features

- **Shift mode:** 5 non-repeating cases (unseen cases are drawn first). Each case gets 75 s, and the timer pauses while the analyzer runs. The shift clock runs 23:30 → 07:00.
- **Three-step workflow:** order panels (each tagged with its real collection tube) → analyzer run → flagged results → choose the professional action (keys 1–4 work).
- **Body map and specimen:** clickable clinical findings, the specimen's appearance, vitals, and a rhythm strip (peaked T waves in the hyperkalemia case).
- **Call log and stamp:** correct critical calls are stamped and logged with time, analytes, recipient and read-back.
- **Practice:** pick any case from the case bank to play it on its own.
- **Simulator:** drag 7 analytes over reference and critical zones and get suggested follow-up tests.
- **Glossary:** searchable side sheet. Abbreviations in result tables link straight to their entry.
- **History:** past shifts are saved in the browser (localStorage).

## Scoring

| | Points |
|---|---|
| All key panels ordered (≤ 1 extra) | +20 |
| Some key panels | +10 |
| No key panels | +5 |
| Correct action | +60 + speed bonus (time left × 0.25) |
| Wrong action | +10 |
| Timed out | +20 |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Zustand · Lucide icons. Fonts: Anuphan, Sriracha and JetBrains Mono via `next/font`. Sound is generated with the Web Audio API, so there are no audio files.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/ (preview: npx serve out)
```

## Deploy (Netlify)

The app runs entirely in the browser, so it ships as a static export (`output: "export"` in `next.config.ts`). `npm run build` writes plain files to `out/`.

`netlify.toml` already sets the build command (`npm run build`), the publish directory (`out`) and Node 22. On Netlify: **Add new site → Import from Git →** pick this repo, then deploy. No environment variables are needed.

## Structure

```
src/lib/data/      cases (12, bilingual), test catalog, glossary/roles, simulator params
src/lib/store.ts   game state, scoring, persisted history
src/lib/i18n.ts    UI strings (th/en)
src/components/    checkin/, shift/, report/, sim/, shared ui/
legacy/            the original single-file prototype
```
