# ReferralLoop architecture

## Product
ReferralLoop is a judge-ready referral coordination demo for public-hospital workflows. It turns a messy referral into structured data, flags urgency and missing information, books a specialist slot, sends a local-language patient message, escalates non-arrival, and shows whether the referral actually closed.

The repository ships two surfaces in one React app: a public landing website at `/` and the working operations app at `/app`. A PWA manifest makes the app installable.

## Stack
- React 19 + Vite + TypeScript
- Tailwind CSS 4 + a small set of custom CSS tokens
- Client-side deterministic demo agent in `client/src/lib/referral.ts`
- LocalStorage persistence for the demo state
- Synthetic data only; no real patient data
- Messaging, OCR, ASR, and slot availability are simulated and clearly labelled

## Design direction
**Warm clinical modernism.** A calm operations desk rather than a hospital dashboard: warm paper background, deep teal navigation, coral action colour, serif display headings, and compact sans-serif operational text.

### Core principles
1. One clear next action on every screen.
2. Show the source and the rule, not a black-box answer.
3. Make the loop visible: received → booked → reminded → arrived or escalated.
4. Safety is part of the interface, not a footnote.

### Colour philosophy
Deep teal communicates institutional trust; warm paper lowers the temperature of a clinical tool; coral marks the human action; amber and red are reserved for urgency and escalation.

### Layout paradigm
A persistent left rail for the workspace, a top context bar, and a two-column working surface: queue on the left, selected referral and next action on the right. Intake uses a three-step vertical flow: input → extraction → action.

### Signature elements
- The loop mark: two arrows circling a coral dot.
- Source snippets under extracted fields.
- A closure timeline with timestamps and a visible "assistive, not diagnostic" label.

### Typography
- Display: Fraunces, 600–700
- Interface: DM Sans, 400–700
- Data and codes: ui-monospace / SFMono-Regular

### Brand essence
The referral desk that makes sure the patient actually reaches care. Calm, precise, accountable.
