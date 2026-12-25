# ReferralLoop requirements

## Goal
Give a hackathon judge a working, end-to-end demonstration of ReferralLoop in under three minutes.

## Required demo flows
1. **Happy path**: load a high-risk maternal referral, extract fields, confirm urgency, book the earliest safe slot, preview and send a Kannada + English patient message, mark the patient arrived, and watch closure metrics update.
2. **Missing information**: load a referral with missing labs, see the missing-field checklist, and see the referral held in `needs_info` rather than booked.
3. **Lost to follow-up**: load a booked referral, simulate no reply, place an IVR call, mark non-arrival, escalate to the ASHA/ANM, and see the escalation in the audit trail.

## Required product surfaces
- Closure desk with searchable queue, status filters, metrics, funnel, and selected-referral detail.
- Intake workspace that accepts pasted text, a PDF/image upload (simulated OCR), and a voice note (simulated transcript), plus one-click sample scenarios.
- Structured extraction panel with source snippets, urgency, missing fields, and human confirmation.
- Slot finder, appointment card, patient message composer with Kannada and English previews, and simulated WhatsApp/SMS send.
- Follow-up timeline with reminder, no-reply call, arrival, and ASHA/ANM escalation.
- Pilot plan view with the 90-day target metrics.
- Audit log view with all referral events.
- Judge demo strip with three scenarios and a reset control.

## Safety and honesty
- The app is assistive workflow automation, not diagnosis or treatment advice.
- All data is synthetic.
- OCR, speech-to-text, messaging, and hospital slot availability are simulated in this demo and labelled as such.
- A human must confirm urgency before booking.
- Every action is timestamped in the audit trail.
