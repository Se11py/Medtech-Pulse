---
name: MedTech Pulse
description: A clinical-lab night shift, played on the technologist's own forms.
colors:
  ink-950: "#0b1330"
  ink-900: "#111c40"
  ink-800: "#1a2856"
  ink-700: "#2a3a6e"
  ink-text: "#e3e8f8"
  ink-text-2: "#a3afd4"
  pen-on-ink: "#9fb0ff"
  ok-on-ink: "#5fd28f"
  paper: "#ecf0ea"
  paper-2: "#f7f9f5"
  paper-3: "#e1e7df"
  rule: "#c6cfc6"
  rule-strong: "#8f9b92"
  text: "#151c36"
  text-2: "#3f4864"
  text-3: "#5d6680"
  pen: "#2438c4"
  pen-hover: "#1b2ca3"
  pen-soft: "#dfe3fb"
  ballpoint: "#22306e"
  canary: "#f4e6a4"
  canary-soft: "#fbf4d6"
  pink: "#f5d3d9"
  stamp: "#c8361f"
  crit: "#a3231a"
  crit-bg: "#fbe2dd"
  high: "#84500a"
  high-bg: "#f7e6c3"
  low: "#1c5394"
  low-bg: "#dbe6f5"
  ok: "#286b43"
  ok-bg: "#dcefe1"
  cap-edta: "#8a6cc9"
  cap-citrate: "#6cb4e4"
  cap-naf: "#8f969e"
  cap-sst: "#d4a21c"
  cap-lihep: "#3d9a5b"
  cap-abg: "#2e7d74"
  cap-urine: "#e2a93b"
typography:
  display:
    fontFamily: "Anuphan, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Anuphan, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Anuphan, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Anuphan, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Anuphan, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.3
  hand:
    fontFamily: "Sriracha, Anuphan, cursive"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.25
  mono-clock:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "1.65rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  mono-id:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.025em"
rounded:
  tag: "4px"
  control: "6px"
  sheet: "6px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  page-gutter: "24px"
components:
  button-primary:
    backgroundColor: "{colors.pen}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 16px"
  button-primary-lg:
    backgroundColor: "{colors.pen}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.pen-hover}"
  button-secondary:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 14px"
  button-ghost:
    textColor: "{colors.text-2}"
    rounded: "{rounded.control}"
    height: "32px"
    padding: "0 8px"
  sheet:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.sheet}"
  sheet-head:
    padding: "10px 16px"
  panel-card:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.control}"
    padding: "10px 10px 8px"
  panel-card-selected:
    backgroundColor: "{colors.pen-soft}"
    textColor: "{colors.pen}"
  flag-critical:
    backgroundColor: "{colors.crit}"
    textColor: "#ffffff"
    rounded: "{rounded.tag}"
    padding: "2px 6px"
  flag-high:
    backgroundColor: "{colors.high-bg}"
    textColor: "{colors.high}"
    rounded: "{rounded.tag}"
    padding: "2px 6px"
  flag-low:
    backgroundColor: "{colors.low-bg}"
    textColor: "{colors.low}"
    rounded: "{rounded.tag}"
    padding: "2px 6px"
  field-line:
    textColor: "{colors.ballpoint}"
    rounded: "0"
    height: "40px"
---

# Design System: MedTech Pulse

## Overview

**Creative North Star: "The Critical-Call Logbook"**

The app is the technologist's own paperwork on a night bench. A night-ink navy shell (the hours, the clock, the route through the shift) holds a pale, cool form-paper work surface ruled with hairlines. Sections are sheets of a lab form with form numbers in their headers; secondary fields take the tints of NCR carbonless copies (canary, pink). Every test panel carries the cap colour of the tube it is drawn into, so the bench's real colour code becomes the interface's colour code.

Colour is rationed by meaning, not decoration. One pen blue marks what you do next. One ballpoint blue-black, written in a Thai hand face, appears only where the technologist has written something themselves. Rubber-stamp vermilion is the alarm, and it lands as a stamp on the result slip when a critical call is made. Everything else is ink, paper and rule.

Density is that of a working form: compact type (most labels 0.72-0.86rem), tight sheet heads, results set in tabular monospace so columns read under a 75-second timer. Motion is physical and brief: a stamp drops with a spring, a log entry is "written" left to right, and everything collapses under reduced motion.

**Key Characteristics:**
- Two materials: night-ink shell above, cool form paper below; sheets overlap the ink band by 24px.
- Hairline form rules (1px `rule`) instead of cards floating on shadows.
- Tube-cap colours tag every panel, as a 3px cap stripe and a drawn tube icon.
- Result status is carried by glyph shape and a text label, with colour as a third channel.
- Three faces with strict jobs: Anuphan UI, Sriracha handwriting, JetBrains Mono for numbers and IDs.

## Colors

Ink and paper neutrals carry the page; four reserved hues each mean exactly one thing.

### Primary
- **Pen Blue** (pen): the current action and only that. Primary button, the selected panel card and its checkbox, focus rings, text caret, selection, range thumb, hover hints on actionable rows. Hover deepens to **Pen Pressed** (pen-hover); **Pen Wash** (pen-soft) is the selected/hover fill.
- **Pen on Ink** (pen-on-ink): the same role on the navy shell, where pen blue would drown: the current case on the route, active nav underline, countdown bar, focus outline inside `.on-ink`.

### Secondary
- **Ballpoint Blue-Black** (ballpoint): the technologist's handwriting. Name written into the check-in form, call-log entries, the "seen" tick and strike-through on played cases. On the ink band the handwritten name lifts to a pale ballpoint tint (#c3cdff).
- **NCR Canary** (canary / canary-soft): the secondary-copy field. Role notes, moderate severity, panels you should have ordered.
- **NCR Pink** (pink): the duplicate copy. Used on the call log's head when the log is shown as the report's copy.

### Tertiary
- **Stamp Vermilion** (stamp): the rubber stamp and the alarm. The CRITICAL stamp on the result slip, the margin rule of the call log, strike-through on a missed call, a failed case on the route, the countdown when time is short, the destructive confirm.
- **Critical Red** (crit / crit-bg): the critical result flag, critical severity, and a wrong chosen action.
- **Result flags**: **High Amber** (high / high-bg), **Low Blue** (low / low-bg), **Normal Green** (ok / ok-bg). Each is a text-on-tint pair. **Monitor Green** (ok-on-ink) is the correct-case dot and live indicator on ink.
- **Tube caps** (cap-edta lavender, cap-citrate light blue, cap-naf grey, cap-sst gold, cap-lihep green, cap-abg teal, cap-urine amber): real specimen-container cap colours, used only to tag panels and specimens.

### Neutral
- **Night Ink** (ink-950 → ink-700): the shell. ink-950 is the header and `html` background; ink-900 the hero bands of check-in and report; ink-800 numbered markers on paper; ink-700 inactive route steps and tracks.
- **Ink Text** (ink-text, ink-text-2): primary and secondary type on the shell.
- **Form Paper** (paper): the page. **Sheet Paper** (paper-2): sheets and controls. **Shaded Field** (paper-3): sheet-head shading and quiet chips.
- **Form Rule** (rule) for hairlines and sheet borders; **Strong Rule** (rule-strong) for field underlines, secondary-button borders, disabled primary.
- **Ink Type** (text, text-2, text-3): body, secondary, and label/meta text on paper.

### Named Rules
**The One Pen Rule.** Pen blue marks the current action. If a pen-blue element is not something the user is about to press, select, or is focused on, it is the wrong colour.

**The Own Hand Rule.** Ballpoint and Sriracha appear together, and only on content the technologist authored (their name, their log entries, their tick marks). System text is never handwritten.

**The Stamp Means Alarm Rule.** Vermilion is the stamp and the alarm. It never decorates, never marks a neutral state, and the critical stamp is its loudest single use on a screen.

**The Cap Code Rule.** Tube-cap colours belong to specimens. A panel is tagged with its container's cap; the cap hues are never reused as accents for anything else.

## Typography

**UI Font:** Anuphan (with ui-sans-serif, system-ui)
**Hand Font:** Sriracha (with Anuphan, cursive)
**Mono Font:** JetBrains Mono (with ui-monospace)

**Character:** Anuphan is a calm, even Thai+Latin face that sets both languages at the same weight and colour; Sriracha is a Thai ballpoint hand used sparingly as the human mark on the form; JetBrains Mono gives clocks, specimen IDs and measured values a tabular instrument read-out.

### Hierarchy
- **Display** (600, 2rem → 2.6rem at sm, 1.15, -0.02em): hero headline on the ink band of check-in and the report. One per screen.
- **Headline** (600, 1.25rem → 1.35rem, -0.01em): the case title on the patient sheet.
- **Title** (600, 0.95-1rem): sheet-head titles and step titles.
- **Body** (400, 0.86-0.95rem, 1.55; 1.65 under `lang="th"`): symptoms, choices, explanations.
- **Label** (600, 0.76rem, sentence case, text-3): field group labels inside sheets ("Vitals", "Specimen").
- **Hand** (Sriracha 400, 1.05rem; 0.8rem for ticks): the technologist's entries.
- **Mono Clock** (JetBrains Mono 500, 1.65rem in the shift bar, up to 3rem on check-in, -0.03em, tabular): shift clock and countdown.
- **Mono ID** (JetBrains Mono 500, 0.72-0.74rem, slight tracking): specimen IDs, case codes, form numbers, vitals and result values.

### Named Rules
**The Mono Is Measurement Rule.** JetBrains Mono is only for things an instrument or a form numbers: times, values, specimen and form IDs, keyboard hints. Prose and labels stay in Anuphan.

**The Thai Leading Rule.** Thai text gets more leading than Latin (1.65 vs 1.55 body); never tighten line-height below that for Thai copy.

## Layout

A centred column, max 1280px, with 16px gutters (24px from sm). The ink shell is a sticky 56px header plus, on check-in and report, an ink hero band; the first paper sheets pull up 24px into that band so the form visibly sits on the night. In play a second ink bar (clock, case route, countdown, score) sits under the header.

Grids follow the form: check-in is 1.25fr / 1fr (sign-in sheet left, case bank and history right) from lg. The shift view is a patient column and a workflow column with the call log full-width below. Panel picker runs 2 → 3 → 5 columns (base / sm / xl); the case bank runs 2 → 3 cells with 1px rule gaps, like a printed grid. Sheets are separated by 24px; inside sheets, padding is 16-24px and sheet heads 10px × 16px. Breakpoints are Tailwind defaults (640 / 768 / 1024 / 1280).

## Elevation & Depth

Mostly flat and ruled. Depth comes from material contrast (paper on ink) and hairlines, with one soft sheet shadow so a form reads as paper lying on the bench.

### Shadow Vocabulary
- **Sheet** (`0 1px 0 rgba(21,28,54,0.04), 0 8px 24px -16px rgba(21,28,54,0.18)`): every form sheet.
- **Pen lift** (`0 1px 0 rgba(255,255,255,0.15) inset, 0 6px 14px -6px rgba(36,56,196,0.6)`): primary button only; removed when disabled.
- **Drawer** (`-12px 0 40px -12px rgba(11,19,48,.45)`): the glossary side sheet over a 45% ink scrim.
- **Cap stripe** (`inset 0 3px 0 <cap colour>`): not depth; the tube-cap tag on panel cards.

### Named Rules
**The Paper Not Plastic Rule.** Sheets get one soft shadow and a hairline border. No stacked elevations, no glows; the pen button is the only lifted control.

## Shapes

Gentle, form-like corners: 6px on sheets and controls, 4px on flags and tags, 3px on checkboxes, full rounds only for route steps, numbered markers, radio dots and progress tracks. Text inputs are not boxes at all: they are ruled lines (1.5px underline) as on a printed form. The call log carries a vermilion margin rule at 4.75rem, like a logbook's ruled margin. Tube icons are drawn SVG silhouettes with filled caps.

## Components

### Buttons
Confident, inked, and few.
- **Shape:** gently rounded (6px); 40px default, 48px large.
- **Primary:** pen blue fill, white 600 text, pen-lift shadow; hover pen-pressed; press nudges down 1px; disabled goes strong-rule grey with no shadow. One per view.
- **Secondary:** sheet paper with strong-rule border, 500 text; hover border darkens to text-3 and fill goes white. When the next step is "next case" it takes a pen border and pen text.
- **Ghost:** 32px, text-2; hover pen text on a pen-wash fill.

### Sheets
- **Corner Style:** 6px. **Background:** sheet paper. **Border:** 1px form rule. **Shadow:** Sheet.
- **Head:** 10px × 16px, hairline under, title left, form number or hint right (mono ID for numbers). Patient sheet head shades to paper-3; the report copy of the call log shades pink.

### Panel cards (test order)
- Sheet-paper tile, 6px, 1px rule, 3px inset cap stripe in the tube's cap colour, tube icon + panel short name + subtitle, square 3px checkbox.
- **Selected:** pen border plus inner pen outline, pen-wash fill, pen text, filled pen checkbox.
- **After the call:** a small tag on the top edge: ok "key panel", canary "not ordered", paper-3 "extra".

### Result flags
- 4px tag, 0.74rem 600, a shape-coded icon plus a text label: dash normal, single arrow high/low, double chevron critical high/low, circle-alert abnormal, triangle-alert critical abnormal.
- Critical flags are white on critical red; high and low are text-on-tint; normal is green text without a fill. Values beside them take the matching text colour and weight.

### Inputs / Fields
- **Style:** transparent, no box, 1.5px strong-rule underline, 40px tall. The name field writes in Sriracha ballpoint; placeholders stay Anuphan.
- **Focus:** underline turns pen blue; global focus ring is 2px pen, 2px offset (pale pen-on-ink inside the shell).

### Navigation
- Ink header, 56px, logo + product name + live station line. Tabs are 0.88rem 500 text on ink with a 2px pen-on-ink underline for the active tab. Language toggle is a segmented pill on a 5% white track; icon buttons are 36px with a 5% white hover.

### Shift bar and case route
- Second ink bar: mono clock, then the five cases as a route of stations (1px-2px connectors). Current station is larger and pen-on-ink with a soft ring; correct cases fill monitor green with a check; missed cases fill stamp with a cross. Countdown is a 6px pill track, pen-on-ink, turning stamp when time is short.

### Call log
- A sheet whose list carries a vermilion margin rule. Each row: mono time in the margin, mono case code, then the analyte and recipient written in Sriracha ballpoint (revealed left-to-right as if written). Correct calls show a green "read back" check and a CRITICAL/URGENT tag; missed calls strike the entry through in stamp red with a stamp-outlined status.

### Stamp
- The rubber stamp lands on the result slip after a correct critical call: double-ruled vermilion frame (6px), bold label over a mono time and operator ID, noise-masked ink, multiply blend, rotated -6deg, dropped in on a spring after a 320ms beat.

### Case bank
- A rule-gapped grid of cells: severity glyph, mono number and code, tube icons for the containers the case needs, condition name. Played cells strike the code through in ballpoint and carry a handwritten "seen" tick.

## Do's and Don'ts

### Do:
- **Do** reserve pen blue (#2438c4) for the current action, selection and focus; use pen-on-ink (#9fb0ff) for that role on the navy shell.
- **Do** set anything the technologist writes in Sriracha ballpoint, and nothing else.
- **Do** tag every test panel and specimen with its real tube-cap colour.
- **Do** carry every result flag with a shape-coded glyph and a text label, never colour alone.
- **Do** set times, values, specimen IDs and form numbers in JetBrains Mono with tabular numerals.
- **Do** build sections as ruled sheets (1px rule, 6px corners, Sheet shadow) on form paper.
- **Do** use NCR pink for duplicate copies and canary for secondary fields and notes.

### Don't:
- **Don't** use stamp vermilion or critical red for anything that is not critical, missed, or time-critical.
- **Don't** handwrite system copy, headings, or labels.
- **Don't** reuse tube-cap hues as general accents or chart colours.
- **Don't** set prose or labels in JetBrains Mono.
- **Don't** add a second filled primary button to a view.
- **Don't** box text inputs; they are ruled lines.
