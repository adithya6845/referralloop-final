# ReferralLoop — judge demo

ReferralLoop is an assistive referral coordination workspace. It turns a messy referral into structured data, flags urgency and missing information, books a specialist slot, sends a local-language patient message, escalates non-arrival, and shows whether the referral actually closed.

**Live demo:** https://8328-i6yz6t3p177ez0cic6h41-b8e3317a.sg1.manus.computer

## What is real in this demo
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

## Local development
```bash
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm build
```
