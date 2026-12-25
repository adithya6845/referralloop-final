# ReferralLoop

ReferralLoop is a healthcare referral coordination product for public-hospital workflows. It turns a messy referral into structured data, flags urgency and missing information, books a specialist slot, sends a local-language patient message, escalates non-arrival, and shows whether the referral actually closed.

The repository contains both:

- **Landing website** at `/` — the story, product preview, safety framing, and judge demo entry point.
- **Working app** at `/app` — the closure desk, intake workspace, three judge scenarios, patient message previews, escalation flow, pilot plan, and audit log.
- **Installable PWA** — the app includes a manifest and icon, so it can be installed from a supported browser.

## Live links

- Preview: https://8328-i6yz6t3p177ez0cic6h41-b8e3317a.sg1.manus.computer
- Production: https://referralloop-xgaqz9cj.manus.space (set visibility to public before sharing with a judge)

## What is real in the demo

- The extraction, urgency rules, missing-field checks, slot finder, message composer, state transitions, metrics, and audit trail are implemented and tested.
- The data is synthetic.
- OCR, speech-to-text, WhatsApp/SMS delivery, IVR calling, and hospital slot availability are simulated and labelled as simulated.
- The app never diagnoses, prescribes, or makes a final clinical decision. A human confirms urgency before booking.

## Three-minute judge script

1. Open the **Closure desk**. Point out the 40% closure rate, 2.5-day median time to specialist, and 20% no-show rate. Say: "This is the problem: a referral is a piece of paper, not a closed loop."
2. Click **Happy path** in the judge demo strip. It opens the **Intake workspace** with a high-risk pregnancy referral.
3. Click **Run agent**. Show the structured fields, the source snippets, the urgent flag, and the human-confirmation checkbox.
4. Tick the confirmation box and click **Confirm & book earliest safe slot**. Show the appointment card and the Kannada and English patient messages.
5. Click **Send WhatsApp + SMS**, then **Simulate no reply → IVR call**, then **Patient arrived**. Show the audit trail and the loop closing.
6. Click **Closure desk**. Show that the referral moved to Arrived and the closure metric updated.
7. Load **Missing information** to show that the agent holds a referral rather than booking it.
8. Load **Lost to follow-up** and click through to **Still no arrival → escalate**. Show the ASHA escalation in the audit trail.

## Project structure

```text
client/src/pages/Landing.tsx      Marketing website
client/src/pages/Home.tsx         Working app
client/src/components/Shell.tsx   App shell, navigation, pills, logo
client/src/lib/referral.ts        Deterministic demo agent and data model
client/src/lib/referral.test.ts   Agent tests
client/public/                    PWA manifest, icon, screenshot, playbook PDF
architecture.md                   Product and design direction
requirements.md                   Product requirements
```

## Local development

```bash
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm build
```

The dev server runs on port 3000. The landing site is at `/` and the app is at `/app`.

## Safety

This is assistive workflow automation, not diagnosis or treatment advice. It is a hackathon demo built with synthetic data. Real deployment requires clinical governance, consent, data protection, integration testing, and local-language validation.
