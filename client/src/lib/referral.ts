export type ReferralStatus =
  | "received"
  | "needs_info"
  | "booked"
  | "reminded"
  | "called"
  | "arrived"
  | "escalated";

export type Urgency = "routine" | "priority" | "urgent";
export type Tone = "neutral" | "good" | "warn" | "danger";

export type TimelineEvent = {
  id: string;
  at: string;
  label: string;
  detail: string;
  tone?: Tone;
};

export type SourceSnippet = {
  field: string;
  snippet: string;
};

export type ExtractedReferral = {
  name: string;
  age: string;
  sex: string;
  phone: string;
  language: string;
  reason: string;
  specialty: string;
  urgency: Urgency;
  gestation: string;
  hb: string;
  tests: string;
  missing: string[];
  sources: SourceSnippet[];
};

export type Appointment = {
  specialty: string;
  hospital: string;
  dateLabel: string;
  timeLabel: string;
  daysOut: number;
  note: string;
};

export type Referral = {
  id: string;
  patientName: string;
  age: string;
  sex: string;
  phone: string;
  language: string;
  reason: string;
  specialty: string;
  urgency: Urgency;
  status: ReferralStatus;
  createdAt: string;
  updatedAt: string;
  source: string;
  summary: string;
  tests: string;
  missing: string[];
  appointment?: Appointment;
  daysToSpecialist?: number;
  assignedTo: string;
  timeline: TimelineEvent[];
  extraction?: ExtractedReferral;
};

export type ScenarioId = "happy" | "missing" | "lost";

export type Scenario = {
  id: ScenarioId;
  title: string;
  subtitle: string;
  text: string;
};

export type Metrics = {
  total: number;
  arrived: number;
  escalated: number;
  closureRate: number;
  noShowRate: number;
  avgDays: string;
  waiting: number;
  booked: number;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "happy",
    title: "Happy path",
    subtitle: "High-risk pregnancy → booked → arrived",
    text: `PHC Anekal — Referral note
Patient: Sushma Devi, 28F
Phone: 98450 11223
Language: Kannada
Reason: High-risk pregnancy, 32 weeks, Hb 7.8 g/dL, previous C-section. Needs obstetric review within 48 hours.
Gestation: 32 weeks
Hb: 7.8 g/dL
Blood group: B+
Ultrasound: Done, no complications`,
  },
  {
    id: "missing",
    title: "Missing information",
    subtitle: "Diabetic foot → held until labs arrive",
    text: `PHC Anekal — Referral note
Patient: Imran Khan, 61M
Phone: 98860 44551
Language: Hindi
Reason: Diabetic foot ulcer, referred to surgery. Needs HbA1c and renal function before appointment.`,
  },
  {
    id: "lost",
    title: "Lost to follow-up",
    subtitle: "Booked → no reply → ASHA escalation",
    text: `PHC Anekal — Referral note
Patient: Lakshmi Rao, 46F
Phone: 99020 77881
Language: Kannada
Reason: Abnormal cervical screening, referred to gynecologic oncology for colposcopy.`,
  },
];

export function uid(prefix = "ref") {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export function nowIso() {
  return new Date().toISOString();
}

export function daysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export function formatShortDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatRelative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function appointmentDateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

function firstMatch(text: string, patterns: RegExp[]) {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

function lineValue(text: string, label: string) {
  const pattern = new RegExp(`^\\s*${label}\\s*[:\\-]\\s*(.+)$`, "im");
  return text.match(pattern)?.[1]?.trim() ?? "";
}

function sourceFor(text: string, value: string, fallback: string) {
  if (!value) return fallback;
  const line = text
    .split(/\r?\n/)
    .map(line => line.trim())
    .find(line => line.toLowerCase().includes(value.toLowerCase().slice(0, 18)));
  return line || fallback;
}

export function specialtyFor(reason: string) {
  const lower = reason.toLowerCase();
  if (/pregnan|obstetric|gestation|caesarean|cesarean|maternal/.test(lower)) {
    return "Obstetrics & Gynecology";
  }
  if (/tuberculosis|\btb\b|cough|sputum/.test(lower)) return "Pulmonology";
  if (/diabetic foot|foot ulcer|ulcer/.test(lower)) return "General Surgery";
  if (/cervical|oncology|colposcopy|cancer/.test(lower)) return "Gynecologic Oncology";
  if (/thyroid/.test(lower)) return "Endocrinology";
  return "Internal Medicine";
}

export function urgencyFor(reason: string, hb: string): Urgency {
  const lower = reason.toLowerCase();
  const hbValue = Number.parseFloat(hb);
  if (
    /bleeding|unconscious|severe|within 48|urgent|high-risk|high risk/.test(lower) ||
    (Number.isFinite(hbValue) && hbValue < 8)
  ) {
    return "urgent";
  }
  if (/tuberculosis|\btb\b|diabetic foot|ulcer|abnormal cervical|colposcopy|cancer/.test(lower)) {
    return "priority";
  }
  return "routine";
}

export function missingFor(input: {
  name: string;
  phone: string;
  reason: string;
  gestation: string;
  hb: string;
  text: string;
}) {
  const missing: string[] = [];
  const lower = input.reason.toLowerCase();
  if (!input.name) missing.push("Patient name");
  if (!input.phone) missing.push("Phone number");
  if (/pregnan|obstetric|gestation|maternal/.test(lower)) {
    if (!input.gestation) missing.push("Gestational age");
    if (!input.hb) missing.push("Hemoglobin");
  }
  if (/diabetic foot|foot ulcer|ulcer/.test(lower)) {
    if (!/hba1c\s*[:=]\s*[\d.]+/i.test(input.text)) missing.push("HbA1c");
    if (!/creatinine\s*[:=]\s*[\d.]+/i.test(input.text)) missing.push("Creatinine");
  }
  if (/tuberculosis|\btb\b|cough/.test(lower)) {
    if (!/(sputum|genexpert|xpert)\s*[:=]\s*\w+/i.test(input.text)) missing.push("Sputum test");
  }
  return missing;
}

export function extractReferral(text: string): ExtractedReferral {
  const clean = text.replace(/\r/g, "").trim();
  const nameLine = lineValue(clean, "Patient") || lineValue(clean, "Name");
  const name = nameLine
    ? nameLine.replace(/,\s*\d{1,2}\s*[FM]\b.*$/i, "").replace(/\s*\(.*?\)\s*$/, "").trim()
    : firstMatch(clean, [/Patient\s*[:\-]\s*([^,\n]+)/i]);
  const age = firstMatch(clean, [
    /Age\s*[:\-]\s*(\d{1,3})/i,
    /,\s*(\d{1,3})\s*[FM]\b/i,
    /\b(\d{1,3})\s*(?:year|yr)s?\b/i,
  ]);
  const sex = firstMatch(clean, [/Sex\s*[:\-]\s*([A-Za-z]+)/i, /,\s*\d{1,3}\s*([FM])\b/i]);
  const phone = firstMatch(clean, [/Phone\s*[:\-]\s*([+\d][\d\s-]{7,})/i, /(\+?91[\s-]?\d{5}[\s-]?\d{5})/]);
  const language = lineValue(clean, "Language") || firstMatch(clean, [/\b(Kannada|Hindi|English|Tamil|Telugu|Malayalam|Marathi|Bengali)\b/i]);
  const reason = lineValue(clean, "Reason") || lineValue(clean, "Referral") || lineValue(clean, "Clinical note");
  const gestation = lineValue(clean, "Gestation") || firstMatch(clean, [/(\d{1,2}\s*weeks?)/i]);
  const rawHb = lineValue(clean, "Hb") || firstMatch(clean, [/\bHb\s*[:=]?\s*([\d.]+)/i]);
  const hb = rawHb.replace(/\s*g\/dL/i, "").trim();
  const bloodGroup = lineValue(clean, "Blood group");
  const ultrasound = lineValue(clean, "Ultrasound");
  const tests = [bloodGroup ? `Blood group ${bloodGroup}` : "", ultrasound ? `Ultrasound: ${ultrasound}` : ""]
    .filter(Boolean)
    .join(" · ");
  const specialty = specialtyFor(reason);
  const urgency = urgencyFor(reason, hb);
  const missing = missingFor({ name, phone, reason, gestation, hb, text: clean });

  const sources: SourceSnippet[] = [
    { field: "Patient", snippet: sourceFor(clean, name, nameLine || "No patient line found") },
    { field: "Reason", snippet: sourceFor(clean, reason, reason || "No reason line found") },
    { field: "Language", snippet: sourceFor(clean, language, language || "Language not found") },
    { field: "Phone", snippet: sourceFor(clean, phone, phone || "Phone not found") },
  ];

  return {
    name,
    age,
    sex: sex ? (sex.toUpperCase().startsWith("F") ? "Female" : "Male") : "",
    phone,
    language,
    reason,
    specialty,
    urgency,
    gestation,
    hb,
    tests,
    missing,
    sources,
  };
}

export function findSlot(extracted: ExtractedReferral): Appointment {
  const daysOut = extracted.urgency === "urgent" ? 2 : extracted.urgency === "priority" ? 3 : 5;
  const date = addDays(new Date(), daysOut);
  return {
    specialty: extracted.specialty,
    hospital: "District Hospital, Anekal",
    dateLabel: appointmentDateLabel(date),
    timeLabel: extracted.urgency === "urgent" ? "10:30 AM" : "11:15 AM",
    daysOut,
    note:
      extracted.urgency === "urgent"
        ? "Earliest safe slot held for human confirmation."
        : "Next available specialist slot.",
  };
}

export function composeMessages(extracted: ExtractedReferral, appointment: Appointment) {
  const name = extracted.name || "patient";
  const kannada = `ನಮಸ್ಕಾರ ${name} ಅವರೇ,\n\nನಿಮ್ಮ ${appointment.specialty} ಭೇಟಿ ${appointment.hospital} ನಲ್ಲಿ ${appointment.dateLabel}, ${appointment.timeLabel} ಗೆ ನಿಗದಿಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಹಿಂದಿನ ಎಲ್ಲಾ ರಿಪೋರ್ಟ್ಗಳನ್ನು ತೆಗೆದುಕೊಂಡು ಬನ್ನಿ.\n\nದಯವಿಟ್ಟು "YES" ಎಂದು ಪ್ರತ್ಯುತ್ತರಿಸಿ. ಇದು ಆರೈಕೆ ಸಮನ್ವಯ ಸಂದೇಶ; ಇದು ರೋಗನಿರ್ಣಯವಲ್ಲ.`;
  const english = `Hello ${name},\n\nYour ${appointment.specialty} appointment is booked at ${appointment.hospital} on ${appointment.dateLabel} at ${appointment.timeLabel}. Please bring your reports and previous prescriptions.\n\nReply YES to confirm. This is a care-coordination message, not a diagnosis.`;
  return { kannada, english };
}

export function statusLabel(status: ReferralStatus) {
  switch (status) {
    case "received":
      return "Received";
    case "needs_info":
      return "Needs info";
    case "booked":
      return "Booked";
    case "reminded":
      return "Messaged";
    case "called":
      return "Called";
    case "arrived":
      return "Arrived";
    case "escalated":
      return "Escalated";
  }
}

export function statusTone(status: ReferralStatus): Tone {
  if (status === "arrived") return "good";
  if (status === "escalated") return "danger";
  if (status === "needs_info") return "warn";
  if (status === "booked" || status === "reminded" || status === "called") return "neutral";
  return "neutral";
}

export function urgencyLabel(urgency: Urgency) {
  if (urgency === "urgent") return "Urgent";
  if (urgency === "priority") return "Priority";
  return "Routine";
}

export function urgencyTone(urgency: Urgency): Tone {
  if (urgency === "urgent") return "danger";
  if (urgency === "priority") return "warn";
  return "neutral";
}

export function timelineEvent(label: string, detail: string, tone: Tone = "neutral"): TimelineEvent {
  return { id: uid("evt"), at: nowIso(), label, detail, tone };
}

export function buildReferralFromExtraction(
  extracted: ExtractedReferral,
  source: string,
): Referral {
  const now = nowIso();
  const status: ReferralStatus = extracted.missing.length > 0 ? "needs_info" : "received";
  return {
    id: uid("ref"),
    patientName: extracted.name || "Unnamed referral",
    age: extracted.age,
    sex: extracted.sex,
    phone: extracted.phone,
    language: extracted.language || "Not stated",
    reason: extracted.reason || "Referral reason not stated",
    specialty: extracted.specialty,
    urgency: extracted.urgency,
    status,
    createdAt: now,
    updatedAt: now,
    source,
    summary: extracted.reason || "Structured referral awaiting review",
    tests: extracted.tests,
    missing: extracted.missing,
    assignedTo: "Referral coordinator",
    timeline: [
      timelineEvent("Referral received", `Source: ${source}. Synthetic demo record.`),
      timelineEvent(
        "Structured extraction complete",
        extracted.missing.length
          ? `Held for missing information: ${extracted.missing.join(", ")}.`
          : "All required fields present. Awaiting human confirmation.",
        extracted.missing.length ? "warn" : "neutral",
      ),
    ],
    extraction: extracted,
  };
}

function seedTimeline(
  createdAt: string,
  steps: Array<{ label: string; detail: string; tone?: Tone; at: string }>,
) {
  return [
    timelineEvent("Referral received", "Source: PHC Anekal. Synthetic demo record."),
    ...steps.map(step => ({ ...step, id: uid("evt") })),
  ].map((event, index) => (index === 0 ? { ...event, at: createdAt } : event));
}

export function seedReferrals(): Referral[] {
  const now = nowIso();
  return [
    {
      id: "ref-1001",
      patientName: "Sushma Devi",
      age: "28",
      sex: "Female",
      phone: "98450 11223",
      language: "Kannada",
      reason: "High-risk pregnancy, 32 weeks, Hb 7.8 g/dL, previous C-section.",
      specialty: "Obstetrics & Gynecology",
      urgency: "urgent",
      status: "booked",
      createdAt: daysAgo(2),
      updatedAt: daysAgo(1),
      source: "PHC Anekal · PDF",
      summary: "Needs obstetric review within 48 hours.",
      tests: "Blood group B+ · Ultrasound: Done, no complications",
      missing: [],
      appointment: {
        specialty: "Obstetrics & Gynecology",
        hospital: "District Hospital, Anekal",
        dateLabel: appointmentDateLabel(addDays(new Date(), 2)),
        timeLabel: "10:30 AM",
        daysOut: 2,
        note: "Earliest safe slot held for human confirmation.",
      },
      daysToSpecialist: 2,
      assignedTo: "Referral coordinator",
      timeline: [
        { id: "evt-1001-a", at: daysAgo(2), label: "Referral received", detail: "Source: PHC Anekal · PDF. Synthetic demo record." },
        { id: "evt-1001-b", at: daysAgo(2), label: "Urgency confirmed", detail: "Hb 7.8 g/dL and 32-week pregnancy triggered urgent routing.", tone: "danger" },
        { id: "evt-1001-c", at: daysAgo(1), label: "Appointment booked", detail: "Obstetrics & Gynecology, District Hospital, 10:30 AM.", tone: "good" },
      ],
    },
    {
      id: "ref-1002",
      patientName: "Ramesh Naik",
      age: "54",
      sex: "Male",
      phone: "98860 22014",
      language: "Kannada",
      reason: "Suspected pulmonary TB, cough for 3 weeks, weight loss.",
      specialty: "Pulmonology",
      urgency: "priority",
      status: "arrived",
      createdAt: daysAgo(5),
      updatedAt: daysAgo(2),
      source: "PHC Anekal · WhatsApp",
      summary: "Sputum test requested; chest X-ray attached.",
      tests: "Sputum: pending · Chest X-ray: available",
      missing: [],
      appointment: {
        specialty: "Pulmonology",
        hospital: "District Hospital, Anekal",
        dateLabel: appointmentDateLabel(addDays(new Date(), -2)),
        timeLabel: "11:15 AM",
        daysOut: 1,
        note: "Next available specialist slot.",
      },
      daysToSpecialist: 1,
      assignedTo: "Referral coordinator",
      timeline: [
        { id: "evt-1002-a", at: daysAgo(5), label: "Referral received", detail: "Source: PHC Anekal · WhatsApp. Synthetic demo record." },
        { id: "evt-1002-b", at: daysAgo(4), label: "Appointment booked", detail: "Pulmonology, District Hospital, 11:15 AM.", tone: "good" },
        { id: "evt-1002-c", at: daysAgo(2), label: "Patient arrived", detail: "Hospital confirmed arrival. Loop closed.", tone: "good" },
      ],
    },
    {
      id: "ref-1003",
      patientName: "Lakshmi Rao",
      age: "46",
      sex: "Female",
      phone: "99020 77881",
      language: "Kannada",
      reason: "Abnormal cervical screening, referred for colposcopy.",
      specialty: "Gynecologic Oncology",
      urgency: "priority",
      status: "escalated",
      createdAt: daysAgo(8),
      updatedAt: daysAgo(2),
      source: "PHC Anekal · PDF",
      summary: "Booked, messaged, called; patient did not arrive.",
      tests: "Cervical screening: abnormal · Colposcopy: pending",
      missing: [],
      appointment: {
        specialty: "Gynecologic Oncology",
        hospital: "District Hospital, Anekal",
        dateLabel: appointmentDateLabel(addDays(new Date(), -3)),
        timeLabel: "11:15 AM",
        daysOut: 4,
        note: "Next available specialist slot.",
      },
      daysToSpecialist: 4,
      assignedTo: "ASHA Lakshmamma",
      timeline: [
        { id: "evt-1003-a", at: daysAgo(8), label: "Referral received", detail: "Source: PHC Anekal · PDF. Synthetic demo record." },
        { id: "evt-1003-b", at: daysAgo(7), label: "Appointment booked", detail: "Gynecologic Oncology, District Hospital, 11:15 AM.", tone: "good" },
        { id: "evt-1003-c", at: daysAgo(6), label: "Patient message sent", detail: "Kannada WhatsApp and SMS delivered." },
        { id: "evt-1003-d", at: daysAgo(5), label: "No reply — IVR call placed", detail: "Called patient; no confirmation." },
        { id: "evt-1003-e", at: daysAgo(2), label: "Escalated to ASHA", detail: "Patient did not arrive. ASHA Lakshmamma notified.", tone: "danger" },
      ],
    },
    {
      id: "ref-1004",
      patientName: "Imran Khan",
      age: "61",
      sex: "Male",
      phone: "98860 44551",
      language: "Hindi",
      reason: "Diabetic foot ulcer, referred to surgery.",
      specialty: "General Surgery",
      urgency: "priority",
      status: "needs_info",
      createdAt: daysAgo(1),
      updatedAt: daysAgo(1),
      source: "PHC Anekal · Photo",
      summary: "Held until HbA1c and creatinine arrive.",
      tests: "No labs attached",
      missing: ["HbA1c", "Creatinine"],
      assignedTo: "Referral coordinator",
      timeline: [
        { id: "evt-1004-a", at: daysAgo(1), label: "Referral received", detail: "Source: PHC Anekal · Photo. Synthetic demo record." },
        { id: "evt-1004-b", at: daysAgo(1), label: "Held for missing information", detail: "HbA1c and creatinine are required before surgical appointment.", tone: "warn" },
      ],
    },
    {
      id: "ref-1005",
      patientName: "Anjali Menon",
      age: "35",
      sex: "Female",
      phone: "98450 66221",
      language: "English",
      reason: "Thyroid nodule, referred to endocrinology.",
      specialty: "Endocrinology",
      urgency: "routine",
      status: "arrived",
      createdAt: daysAgo(6),
      updatedAt: daysAgo(3),
      source: "PHC Anekal · PDF",
      summary: "Ultrasound and TSH attached.",
      tests: "TSH: 2.4 mIU/L · Ultrasound: nodule 1.8 cm",
      missing: [],
      appointment: {
        specialty: "Endocrinology",
        hospital: "District Hospital, Anekal",
        dateLabel: appointmentDateLabel(addDays(new Date(), -3)),
        timeLabel: "11:15 AM",
        daysOut: 3,
        note: "Next available specialist slot.",
      },
      daysToSpecialist: 3,
      assignedTo: "Referral coordinator",
      timeline: [
        { id: "evt-1005-a", at: daysAgo(6), label: "Referral received", detail: "Source: PHC Anekal · PDF. Synthetic demo record." },
        { id: "evt-1005-b", at: daysAgo(5), label: "Appointment booked", detail: "Endocrinology, District Hospital, 11:15 AM.", tone: "good" },
        { id: "evt-1005-c", at: daysAgo(3), label: "Patient arrived", detail: "Hospital confirmed arrival. Loop closed.", tone: "good" },
      ],
    },
  ];
}

export function computeMetrics(referrals: Referral[]): Metrics {
  const total = referrals.length;
  const arrived = referrals.filter(referral => referral.status === "arrived").length;
  const escalated = referrals.filter(referral => referral.status === "escalated").length;
  const waiting = referrals.filter(referral =>
    ["received", "needs_info", "booked", "reminded", "called"].includes(referral.status),
  ).length;
  const booked = referrals.filter(referral =>
    ["booked", "reminded", "called"].includes(referral.status),
  ).length;
  const withDays = referrals.filter(referral => typeof referral.daysToSpecialist === "number");
  const avgDays = withDays.length
    ? (withDays.reduce((sum, referral) => sum + (referral.daysToSpecialist ?? 0), 0) / withDays.length).toFixed(1)
    : "—";
  return {
    total,
    arrived,
    escalated,
    closureRate: total ? Math.round((arrived / total) * 100) : 0,
    noShowRate: total ? Math.round((escalated / total) * 100) : 0,
    avgDays,
    waiting,
    booked,
  };
}

export function statusOrder(status: ReferralStatus) {
  const order: ReferralStatus[] = ["received", "needs_info", "booked", "reminded", "called", "arrived", "escalated"];
  return order.indexOf(status);
}
