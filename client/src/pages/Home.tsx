import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  Clock3,
  FileText,
  FileWarning,
  HeartPulse,
  Inbox,
  ListFilter,
  MapPin,
  MessageCircle,
  Mic,
  PhoneCall,
  PhoneMissed,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Timer,
  TrendingUp,
  Upload,
  Users,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Shell,
  SectionLabel,
  StatusPill,
  UrgencyPill,
  type View,
} from "@/components/Shell";
import {
  buildReferralFromExtraction,
  composeMessages,
  computeMetrics,
  daysAgo,
  extractReferral,
  findSlot,
  formatDateTime,
  formatRelative,
  formatShortDate,
  nowIso,
  SCENARIOS,
  seedReferrals,
  statusLabel,
  timelineEvent,
  urgencyLabel,
  type Appointment,
  type ExtractedReferral,
  type Referral,
  type ReferralStatus,
  type Scenario,
  type ScenarioId,
  type TimelineEvent,
} from "@/lib/referral";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "referralloop-demo-v1";

function loadInitialReferrals(): Referral[] {
  if (typeof window === "undefined") return seedReferrals();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed as Referral[];
    }
  } catch {
    // Fall through to the seeded demo.
  }
  return seedReferrals();
}

function delay(ms: number) {
  return new Promise(resolve => window.setTimeout(resolve, ms));
}

function ScenarioStrip({
  activeScenario,
  onLoad,
}: {
  activeScenario: ScenarioId | null;
  onLoad: (id: ScenarioId) => void;
}) {
  return (
    <section className="mb-5 rounded-2xl border border-[#e4dfd5] bg-[#fffdf9] p-3 shadow-[0_10px_30px_rgba(24,48,47,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#fbe8df] text-[#c65d3b]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6f807b]">
              Judge demo
            </div>
            <div className="text-[11px] text-[#7b8b86]">
              Load a scenario, then click through the loop.
            </div>
          </div>
        </div>
        <span className="rounded-full border border-[#e7dccd] bg-[#f8f4ec] px-2.5 py-1 text-[10px] font-semibold text-[#7c6b58]">
          Synthetic data · simulated messaging
        </span>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {SCENARIOS.map(scenario => {
          const active = activeScenario === scenario.id;
          const Icon =
            scenario.id === "happy" ? CheckCircle2 : scenario.id === "missing" ? FileWarning : PhoneMissed;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onLoad(scenario.id)}
              className={cn(
                "group flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition",
                active
                  ? "border-[#d97757] bg-[#fdf0ea] shadow-[0_6px_18px_rgba(198,93,59,0.12)]"
                  : "border-[#e8e2d7] bg-white hover:border-[#cfc5b5] hover:bg-[#fffaf4]",
              )}
            >
              <Icon
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0",
                  scenario.id === "happy"
                    ? "text-[#2f7d5b]"
                    : scenario.id === "missing"
                      ? "text-[#b7791f]"
                      : "text-[#b4433b]",
                )}
              />
              <span className="min-w-0">
                <span className="block text-[12px] font-bold text-[#18302f]">{scenario.title}</span>
                <span className="mt-0.5 block text-[10.5px] leading-4 text-[#71807c]">{scenario.subtitle}</span>
              </span>
              <ChevronRight className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b6ada0] transition group-hover:translate-x-0.5 group-hover:text-[#c65d3b]" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "neutral",
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof Activity;
  tone?: "neutral" | "good" | "warn" | "coral";
}) {
  const toneClass = {
    neutral: "bg-[#eef4f2] text-[#3f6b63]",
    good: "bg-[#eaf6ef] text-[#2f7d5b]",
    warn: "bg-[#fbf4e4] text-[#9a671d]",
    coral: "bg-[#fbe8df] text-[#c65d3b]",
  }[tone];
  return (
    <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7a8985]">{label}</div>
          <div className="font-display mt-1 text-[31px] font-semibold leading-none tracking-[-0.03em] text-[#18302f]">
            {value}
          </div>
        </div>
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", toneClass)}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-2 text-[11px] leading-4 text-[#75847f]">{detail}</div>
    </div>
  );
}

function LoopFunnel({ referrals }: { referrals: Referral[] }) {
  const total = Math.max(1, referrals.length);
  const stages = [
    {
      label: "Received",
      count: referrals.filter(r => ["received", "needs_info"].includes(r.status)).length,
      bar: "bg-[#8fb0a9]",
      text: "text-[#3f6b63]",
    },
    {
      label: "Booked",
      count: referrals.filter(r => ["booked", "reminded", "called"].includes(r.status)).length,
      bar: "bg-[#d97757]",
      text: "text-[#c65d3b]",
    },
    {
      label: "Arrived",
      count: referrals.filter(r => r.status === "arrived").length,
      bar: "bg-[#2f7d5b]",
      text: "text-[#2f7d5b]",
    },
    {
      label: "Escalated",
      count: referrals.filter(r => r.status === "escalated").length,
      bar: "bg-[#b4433b]",
      text: "text-[#b4433b]",
    },
  ];
  return (
    <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7a8985]">
            The loop, at a glance
          </div>
          <div className="mt-0.5 text-[12px] text-[#65746f]">
            Where every referral sits right now.
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#8b9994]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d97757]" />
          Live demo state
        </div>
      </div>
      <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-[#eef1ee]">
        {stages.map(stage => (
          <div
            key={stage.label}
            className={cn("h-full transition-all duration-500", stage.bar)}
            style={{ width: `${Math.max(4, (stage.count / total) * 100)}%` }}
            title={`${stage.label}: ${stage.count}`}
          />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stages.map(stage => (
          <div key={stage.label} className="rounded-xl bg-[#f8f7f3] px-3 py-2">
            <div className={cn("text-[18px] font-bold leading-none", stage.text)}>{stage.count}</div>
            <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#84928d]">
              {stage.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineList({ events, compact = false }: { events: TimelineEvent[]; compact?: boolean }) {
  return (
    <ol className="relative space-y-3 before:absolute before:left-[6px] before:top-1 before:h-[calc(100%-8px)] before:w-px before:bg-[#e5ded2]">
      {events.map(event => (
        <li key={event.id} className="relative pl-5">
          <span
            className={cn(
              "absolute left-0 top-1.5 h-[13px] w-[13px] rounded-full border-2 border-white shadow-[0_0_0_1px_#e2dacd]",
              event.tone === "good"
                ? "bg-[#2f7d5b]"
                : event.tone === "warn"
                  ? "bg-[#b7791f]"
                  : event.tone === "danger"
                    ? "bg-[#b4433b]"
                    : "bg-[#8fb0a9]",
            )}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span className="text-[11.5px] font-bold text-[#263f3c]">{event.label}</span>
            <span className="text-[10px] text-[#8b9994]">{formatDateTime(event.at)}</span>
          </div>
          <p className={cn("mt-0.5 text-[11px] leading-4 text-[#6f807b]", compact && "line-clamp-2")}>
            {event.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}

function AppointmentCard({ appointment, compact = false }: { appointment: Appointment; compact?: boolean }) {
  return (
    <div className={cn("rounded-2xl border border-[#cfe0d8] bg-[#f1f8f4] p-4", compact && "p-3")}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#3f7b65]">
            Confirmed appointment
          </div>
          <div className="mt-1 text-[14px] font-bold text-[#18302f]">{appointment.specialty}</div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#55726a]">
            <Building2 className="h-3.5 w-3.5" />
            {appointment.hospital}
          </div>
        </div>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#2f7d5b]">
          {appointment.daysOut}d
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe0d8] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#315a4d]">
          <CalendarClock className="h-3.5 w-3.5" />
          {appointment.dateLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe0d8] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#315a4d]">
          <Clock3 className="h-3.5 w-3.5" />
          {appointment.timeLabel}
        </span>
      </div>
      <p className="mt-2 text-[10.5px] leading-4 text-[#6a8078]">{appointment.note}</p>
    </div>
  );
}

function MissingInfo({ missing }: { missing: string[] }) {
  if (!missing.length) return null;
  return (
    <div className="rounded-2xl border border-[#ead2a3] bg-[#fbf4e4] p-4">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a5a13]">
        <CircleAlert className="h-4 w-4" />
        Held for missing information
      </div>
      <p className="mt-1.5 text-[11px] leading-4 text-[#7d642f]">
        The agent does not book until these fields are present.
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {missing.map(item => (
          <span
            key={item}
            className="rounded-full border border-[#e3c88f] bg-white/70 px-2.5 py-1 text-[10.5px] font-semibold text-[#7a5518]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function QueueRow({
  referral,
  selected,
  onSelect,
}: {
  referral: Referral;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group w-full rounded-2xl border px-3 py-3 text-left transition",
        selected
          ? "border-[#d97757] bg-[#fdf0ea] shadow-[0_8px_22px_rgba(198,93,59,0.1)]"
          : "border-transparent bg-white hover:border-[#e4dfd5] hover:bg-[#fffaf4]",
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
            selected ? "bg-[#d97757] text-white" : "bg-[#eef4f2] text-[#3f6b63]",
          )}
        >
          {referral.patientName
            .split(" ")
            .map(part => part[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="truncate text-[12.5px] font-bold text-[#18302f]">{referral.patientName}</span>
            <span className="text-[10px] text-[#8b9994]">{formatRelative(referral.updatedAt)}</span>
          </div>
          <div className="mt-0.5 line-clamp-1 text-[11px] text-[#6f807b]">{referral.reason}</div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <StatusPill status={referral.status} />
            <UrgencyPill urgency={referral.urgency} />
            <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-[#8b9994]">
              {referral.specialty}
              <ChevronRight className="h-3 w-3 transition group-hover:translate-x-0.5 group-hover:text-[#c65d3b]" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

function DeskDetail({
  referral,
  onAction,
}: {
  referral: Referral;
  onAction: (action: "book" | "send" | "call" | "arrived" | "escalate" | "request_info") => void;
}) {
  const hasInfoRequest = referral.timeline.some(event => event.label.includes("Missing-information request"));
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <SectionLabel>Selected referral</SectionLabel>
            <h2 className="font-display mt-1 truncate text-[24px] font-semibold tracking-[-0.02em] text-[#18302f]">
              {referral.patientName}
            </h2>
            <div className="mt-1 text-[11.5px] text-[#6f807b]">
              {[referral.age && `${referral.age}y`, referral.sex, referral.language].filter(Boolean).join(" · ")}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <StatusPill status={referral.status} />
            <UrgencyPill urgency={referral.urgency} />
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-[#f8f7f3] p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a8985]">Referral reason</div>
          <p className="mt-1 text-[12px] leading-5 text-[#344b48]">{referral.reason}</p>
          {referral.tests && (
            <p className="mt-2 text-[10.5px] leading-4 text-[#788782]">
              <span className="font-semibold text-[#5d6f6a]">Attached: </span>
              {referral.tests}
            </p>
          )}
        </div>

        {referral.missing.length > 0 && <div className="mt-3"><MissingInfo missing={referral.missing} /></div>}
        {referral.appointment && <div className="mt-3"><AppointmentCard appointment={referral.appointment} compact /></div>}

        <div className="mt-4 flex flex-wrap gap-2">
          {referral.status === "needs_info" && (
            <button
              type="button"
              onClick={() => onAction("request_info")}
              disabled={hasInfoRequest}
              className="inline-flex items-center gap-2 rounded-full bg-[#18302f] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#234642] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FileWarning className="h-3.5 w-3.5" />
              {hasInfoRequest ? "Missing-info request sent" : "Request missing info"}
            </button>
          )}
          {referral.status === "received" && (
            <button
              type="button"
              onClick={() => onAction("book")}
              className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#c65d3b]"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              Book earliest slot
            </button>
          )}
          {referral.status === "booked" && (
            <button
              type="button"
              onClick={() => onAction("send")}
              className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#c65d3b]"
            >
              <Send className="h-3.5 w-3.5" />
              Send patient message
            </button>
          )}
          {referral.status === "reminded" && (
            <button
              type="button"
              onClick={() => onAction("call")}
              className="inline-flex items-center gap-2 rounded-full bg-[#18302f] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#234642]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              No reply — place IVR call
            </button>
          )}
          {referral.status === "called" && (
            <>
              <button
                type="button"
                onClick={() => onAction("arrived")}
                className="inline-flex items-center gap-2 rounded-full bg-[#2f7d5b] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#276b4d]"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Patient arrived
              </button>
              <button
                type="button"
                onClick={() => onAction("escalate")}
                className="inline-flex items-center gap-2 rounded-full border border-[#e3b5aa] bg-[#fdf0ed] px-4 py-2 text-[11px] font-bold text-[#a43d2f] transition hover:bg-[#fbe4de]"
              >
                <PhoneMissed className="h-3.5 w-3.5" />
                Escalate to ASHA
              </button>
            </>
          )}
          {referral.status === "escalated" && (
            <button
              type="button"
              onClick={() => onAction("arrived")}
              className="inline-flex items-center gap-2 rounded-full border border-[#cfe0d8] bg-[#f1f8f4] px-4 py-2 text-[11px] font-bold text-[#2f7d5b] transition hover:bg-[#e6f4ec]"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark arrived after ASHA follow-up
            </button>
          )}
          {referral.status === "arrived" && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#b7dcc8] bg-[#eaf6ef] px-4 py-2 text-[11px] font-bold text-[#22674b]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Loop closed
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
        <div className="flex items-center justify-between">
          <SectionLabel>Closure timeline</SectionLabel>
          <span className="text-[10px] font-semibold text-[#8b9994]">{referral.timeline.length} events</span>
        </div>
        <div className="mt-4">
          <TimelineList events={referral.timeline} />
        </div>
      </div>
    </div>
  );
}

function ClosureDesk({
  referrals,
  selectedId,
  onSelect,
  onAction,
}: {
  referrals: Referral[];
  selectedId: string;
  onSelect: (id: string) => void;
  onAction: (id: string, action: "book" | "send" | "call" | "arrived" | "escalate" | "request_info") => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "needs_info" | "in_flight" | "arrived" | "escalated">("all");
  const metrics = computeMetrics(referrals);
  const selected = referrals.find(referral => referral.id === selectedId) ?? referrals[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...referrals]
      .filter(referral => {
        if (filter === "needs_info" && referral.status !== "needs_info") return false;
        if (filter === "arrived" && referral.status !== "arrived") return false;
        if (filter === "escalated" && referral.status !== "escalated") return false;
        if (filter === "in_flight" && !["received", "booked", "reminded", "called"].includes(referral.status)) {
          return false;
        }
        if (!q) return true;
        return [referral.patientName, referral.reason, referral.specialty, statusLabel(referral.status)]
          .join(" ")
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [filter, query, referrals]);

  const filters: Array<{ id: typeof filter; label: string }> = [
    { id: "all", label: "All" },
    { id: "needs_info", label: "Needs info" },
    { id: "in_flight", label: "In flight" },
    { id: "arrived", label: "Arrived" },
    { id: "escalated", label: "Escalated" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Referral closure"
          value={`${metrics.closureRate}%`}
          detail={`${metrics.arrived} of ${metrics.total} referrals confirmed at the specialist.`}
          icon={CheckCircle2}
          tone="good"
        />
        <MetricCard
          label="Median time to specialist"
          value={`${metrics.avgDays}d`}
          detail="From referral to the booked specialist visit."
          icon={Timer}
          tone="coral"
        />
        <MetricCard
          label="No-show / lost"
          value={`${metrics.noShowRate}%`}
          detail={`${metrics.escalated} referrals escalated to the ASHA/ANM.`}
          icon={PhoneMissed}
          tone="warn"
        />
        <MetricCard
          label="Referrals in flight"
          value={String(metrics.waiting)}
          detail={`${metrics.booked} booked and waiting for arrival.`}
          icon={Activity}
          tone="neutral"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <LoopFunnel referrals={referrals} />
        <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7a8985]">Pilot target</div>
              <div className="mt-1 text-[12px] leading-5 text-[#65746f]">
                A 90-day pilot with one PHC and one district hospital, measured against the paper referral baseline.
              </div>
            </div>
            <div className="rounded-full bg-[#fdf0ea] px-2.5 py-1 text-[10px] font-bold text-[#a44d37]">90 days</div>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[
              { label: "Closure", target: "+20 pp", note: "vs. baseline" },
              { label: "Time to specialist", target: "-30%", note: "median days" },
              { label: "No-shows", target: "-25%", note: "booked patients" },
            ].map(item => (
              <div key={item.label} className="rounded-xl bg-[#f8f7f3] px-3 py-2">
                <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#84928d]">{item.label}</div>
                <div className="mt-1 text-[17px] font-bold text-[#18302f]">{item.target}</div>
                <div className="text-[10px] text-[#8b9994]">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-2xl border border-[#e4dfd5] bg-[#fffdf9] p-3 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7a8985]">Referral queue</div>
              <div className="mt-0.5 text-[12px] text-[#65746f]">{filtered.length} referrals</div>
            </div>
            <div className="relative w-full sm:w-[190px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9aa7a2]" />
              <input
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Search patient or reason"
                className="w-full rounded-full border border-[#e2dbcf] bg-white py-2 pl-8 pr-3 text-[11px] text-[#18302f] outline-none transition placeholder:text-[#9aa7a2] focus:border-[#d97757]"
              />
            </div>
          </div>
          <div className="mb-2 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {filters.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={cn(
                  "shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition",
                  filter === item.id
                    ? "border-[#18302f] bg-[#18302f] text-white"
                    : "border-[#e2dbcf] bg-white text-[#667772] hover:border-[#c9beb0]",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="max-h-[620px] space-y-1.5 overflow-y-auto pr-0.5">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#dcd4c7] bg-white p-8 text-center">
                <ListFilter className="mx-auto h-6 w-6 text-[#b6ada0]" />
                <div className="mt-2 text-[12px] font-semibold text-[#4d625e]">No referrals match this view.</div>
                <div className="mt-1 text-[11px] text-[#8b9994]">Try a different search or filter.</div>
              </div>
            ) : (
              filtered.map(referral => (
                <QueueRow
                  key={referral.id}
                  referral={referral}
                  selected={selected?.id === referral.id}
                  onSelect={() => onSelect(referral.id)}
                />
              ))
            )}
          </div>
        </div>

        {selected ? (
          <DeskDetail referral={selected} onAction={action => onAction(selected.id, action)} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dcd4c7] bg-white p-8 text-center text-[12px] text-[#7b8b86]">
            Select a referral to see its next action.
          </div>
        )}
      </div>
    </div>
  );
}

function SourceRow({ field, snippet }: { field: string; snippet: string }) {
  return (
    <div className="flex items-start gap-2 border-b border-[#eee8dd] py-1.5 last:border-0">
      <span className="w-[64px] shrink-0 text-[10px] font-bold uppercase tracking-[0.08em] text-[#8b9994]">{field}</span>
      <span className="text-[10.5px] leading-4 text-[#5d6f6a]">{snippet}</span>
    </div>
  );
}

function IntakeWorkspace({
  intakeText,
  setIntakeText,
  intakeSource,
  setIntakeSource,
  fileName,
  setFileName,
  activeScenario,
  onLoadScenario,
  onFile,
  onVoice,
  onRun,
  isProcessing,
  processingStep,
  extraction,
  activeReferral,
  humanConfirmed,
  setHumanConfirmed,
  onBook,
  onSend,
  onCall,
  onArrived,
  onEscalate,
  onRequestInfo,
  onResetIntake,
}: {
  intakeText: string;
  setIntakeText: (text: string) => void;
  intakeSource: string;
  setIntakeSource: (source: string) => void;
  fileName: string;
  setFileName: (name: string) => void;
  activeScenario: ScenarioId | null;
  onLoadScenario: (id: ScenarioId) => void;
  onFile: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onVoice: () => void;
  onRun: () => void;
  isProcessing: boolean;
  processingStep: number;
  extraction: ExtractedReferral | null;
  activeReferral: Referral | null;
  humanConfirmed: boolean;
  setHumanConfirmed: (value: boolean) => void;
  onBook: () => void;
  onSend: () => void;
  onCall: () => void;
  onArrived: () => void;
  onEscalate: () => void;
  onRequestInfo: () => void;
  onResetIntake: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentExtraction = extraction ?? activeReferral?.extraction ?? null;
  const appointment = activeReferral?.appointment ?? (currentExtraction ? findSlot(currentExtraction) : null);
  const messages = currentExtraction && appointment ? composeMessages(currentExtraction, appointment) : null;
  const hasInfoRequest = activeReferral?.timeline.some(event => event.label.includes("Missing-information request"));
  const processingSteps = [
    "Reading referral",
    "Extracting patient and reason",
    "Checking red-flag rules",
    "Checking missing information",
  ];

  return (
    <div className="space-y-5">
      <ScenarioStrip activeScenario={activeScenario} onLoad={onLoadScenario} />

      <div className="grid gap-4 xl:grid-cols-[0.96fr_1.04fr]">
        <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <SectionLabel>Step 1 · Referral input</SectionLabel>
              <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#18302f]">
                Start with the messy version.
              </h2>
              <p className="mt-1 text-[11.5px] leading-5 text-[#6f807b]">
                Paste a referral, upload a PDF or photo, or use a voice note. This demo uses synthetic content and simulated OCR/ASR.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetIntake}
              className="shrink-0 rounded-full border border-[#e2dbcf] px-2.5 py-1 text-[10px] font-semibold text-[#7b8b86] transition hover:border-[#c65d3b] hover:text-[#a44d37]"
            >
              Clear
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2dbcf] bg-[#fffdf9] px-3 py-1.5 text-[10.5px] font-semibold text-[#4d625e] transition hover:border-[#d97757] hover:text-[#a44d37]"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload PDF / photo
            </button>
            <input ref={fileInputRef} type="file" accept=".pdf,image/*,.txt" className="hidden" onChange={onFile} />
            <button
              type="button"
              onClick={onVoice}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2dbcf] bg-[#fffdf9] px-3 py-1.5 text-[10.5px] font-semibold text-[#4d625e] transition hover:border-[#d97757] hover:text-[#a44d37]"
            >
              <Mic className="h-3.5 w-3.5" />
              Voice note
            </button>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#f8f4ec] px-2.5 py-1 text-[10px] font-semibold text-[#7c6b58]">
              <FileText className="h-3 w-3" />
              {fileName || intakeSource}
            </span>
          </div>

          <textarea
            value={intakeText}
            onChange={event => {
              setIntakeText(event.target.value);
              if (intakeSource !== "Pasted text") setIntakeSource("Pasted text");
            }}
            rows={13}
            spellCheck={false}
            className="mt-3 w-full resize-y rounded-2xl border border-[#e2dbcf] bg-[#fbfaf6] p-3 font-mono text-[11.5px] leading-5 text-[#2f4440] outline-none transition placeholder:text-[#9aa7a2] focus:border-[#d97757]"
            placeholder="Paste the referral note here..."
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="text-[10px] text-[#8b9994]">
              {intakeText.trim().split(/\s+/).filter(Boolean).length} words · synthetic demo
            </div>
            <button
              type="button"
              onClick={onRun}
              disabled={isProcessing || !intakeText.trim()}
              className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-4 py-2 text-[11px] font-bold text-white shadow-[0_8px_18px_rgba(198,93,59,0.22)] transition hover:bg-[#c65d3b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Running agent…
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Run agent
                </>
              )}
            </button>
          </div>

          <div className="mt-4 rounded-xl border border-[#e8e2d7] bg-[#fbfaf6] p-3">
            <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a8985]">What the agent does</div>
            <div className="mt-2 grid gap-1.5 text-[10.5px] leading-4 text-[#667772] sm:grid-cols-2">
              <div className="flex gap-1.5"><Check className="mt-0.5 h-3 w-3 text-[#2f7d5b]" /> Extracts fields with source snippets</div>
              <div className="flex gap-1.5"><Check className="mt-0.5 h-3 w-3 text-[#2f7d5b]" /> Applies red-flag and missing-field rules</div>
              <div className="flex gap-1.5"><Check className="mt-0.5 h-3 w-3 text-[#2f7d5b]" /> Requires a human confirmation</div>
              <div className="flex gap-1.5"><Check className="mt-0.5 h-3 w-3 text-[#2f7d5b]" /> Never diagnoses or prescribes</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <SectionLabel>Step 2 · Structured extraction</SectionLabel>
              <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#18302f]">
                Show the source, not a black box.
              </h2>
              <p className="mt-1 text-[11.5px] leading-5 text-[#6f807b]">
                Every field carries a source snippet. A human confirms urgency before booking.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b7dcc8] bg-[#eaf6ef] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#22674b]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Assistive
            </span>
          </div>

          {isProcessing ? (
            <div className="mt-5 rounded-2xl border border-[#e8e2d7] bg-[#fbfaf6] p-5">
              <div className="flex items-center gap-2 text-[12px] font-bold text-[#18302f]">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#d97757]/30 border-t-[#d97757]" />
                Running the referral agent
              </div>
              <div className="mt-4 space-y-2">
                {processingSteps.map((step, index) => (
                  <div key={step} className="flex items-center gap-2 text-[11px]">
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full border text-[9px]",
                        index < processingStep
                          ? "border-[#2f7d5b] bg-[#2f7d5b] text-white"
                          : index === processingStep
                            ? "border-[#d97757] bg-[#fdf0ea] text-[#c65d3b]"
                            : "border-[#dcd4c7] bg-white text-[#b6ada0]",
                      )}
                    >
                      {index < processingStep ? <Check className="h-2.5 w-2.5" /> : index + 1}
                    </span>
                    <span className={index <= processingStep ? "font-semibold text-[#344b48]" : "text-[#9aa7a2]"}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : !currentExtraction ? (
            <div className="mt-5 rounded-2xl border border-dashed border-[#dcd4c7] bg-[#fbfaf6] p-8 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#eef4f2] text-[#3f6b63]">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div className="mt-3 text-[12.5px] font-bold text-[#344b48]">No extraction yet.</div>
              <div className="mt-1 text-[11px] text-[#7b8b86]">
                Load a judge scenario or paste a referral, then click Run agent.
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  ["Patient", currentExtraction.name || "Not found"],
                  ["Age / sex", [currentExtraction.age && `${currentExtraction.age}y`, currentExtraction.sex].filter(Boolean).join(" · ") || "Not found"],
                  ["Phone", currentExtraction.phone || "Not found"],
                  ["Language", currentExtraction.language || "Not stated"],
                  ["Reason", currentExtraction.reason || "Not found"],
                  ["Specialty", currentExtraction.specialty],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-[#eee8dd] bg-[#fffdf9] px-3 py-2">
                    <div className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#8b9994]">{label}</div>
                    <div className="mt-1 text-[11.5px] font-semibold leading-4 text-[#263f3c]">{value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <UrgencyPill urgency={currentExtraction.urgency} />
                <span className="rounded-full border border-[#e2dbcf] bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#5d6f6a]">
                  Routing flag, not a diagnosis
                </span>
                {currentExtraction.hb && (
                  <span className="rounded-full border border-[#efc0b7] bg-[#fdf0ed] px-2.5 py-1 text-[10.5px] font-semibold text-[#a43d2f]">
                    Hb {currentExtraction.hb} g/dL
                  </span>
                )}
                {currentExtraction.gestation && (
                  <span className="rounded-full border border-[#e2dbcf] bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#5d6f6a]">
                    {currentExtraction.gestation}
                  </span>
                )}
              </div>

              {currentExtraction.missing.length > 0 ? (
                <MissingInfo missing={currentExtraction.missing} />
              ) : (
                <div className="rounded-2xl border border-[#cfe0d8] bg-[#f1f8f4] p-3">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-[#22674b]">
                    <CheckCircle2 className="h-4 w-4" />
                    All required fields present
                  </div>
                  <div className="mt-1 text-[10.5px] leading-4 text-[#5d7d70]">
                    Confirm the urgency and details below before the agent books a slot.
                  </div>
                  <label className="mt-3 flex cursor-pointer items-start gap-2 rounded-xl border border-[#cfe0d8] bg-white/70 p-2.5">
                    <input
                      type="checkbox"
                      checked={humanConfirmed}
                      onChange={event => setHumanConfirmed(event.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 accent-[#2f7d5b]"
                    />
                    <span className="text-[10.5px] leading-4 text-[#42665b]">
                      I am a clinician or trained coordinator. I confirmed the referral details and urgency.
                    </span>
                  </label>
                </div>
              )}

              <div className="rounded-xl border border-[#eee8dd] bg-[#fbfaf6] p-3">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a8985]">
                  Source snippets
                </div>
                <div className="mt-1">
                  {currentExtraction.sources.map(source => (
                    <SourceRow key={source.field} field={source.field} snippet={source.snippet} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {currentExtraction && (
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <SectionLabel>Step 3 · Next action</SectionLabel>
                <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#18302f]">
                  Close the loop.
                </h2>
              </div>
              {activeReferral && <StatusPill status={activeReferral.status} />}
            </div>

            {!activeReferral ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[#dcd4c7] bg-[#fbfaf6] p-6 text-center text-[11.5px] text-[#7b8b86]">
                Run the agent to create a referral record and unlock the next action.
              </div>
            ) : activeReferral.status === "needs_info" ? (
              <div className="mt-4 space-y-3">
                <MissingInfo missing={currentExtraction.missing} />
                <button
                  type="button"
                  onClick={onRequestInfo}
                  disabled={hasInfoRequest}
                  className="inline-flex items-center gap-2 rounded-full bg-[#18302f] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#234642] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FileWarning className="h-3.5 w-3.5" />
                  {hasInfoRequest ? "Missing-info request sent to PHC" : "Request missing info from PHC"}
                </button>
                <p className="text-[10.5px] leading-4 text-[#7b8b86]">
                  The referral stays held. No slot is booked until the missing fields arrive.
                </p>
              </div>
            ) : !activeReferral.appointment ? (
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-[#e2dbcf] bg-[#fffdf9] p-4">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a8985]">
                    <CalendarClock className="h-4 w-4 text-[#c65d3b]" />
                    Earliest safe slot
                  </div>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    <div className="rounded-xl bg-[#f8f7f3] px-3 py-2">
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#8b9994]">Specialty</div>
                      <div className="mt-1 text-[11.5px] font-semibold text-[#263f3c]">{findSlot(currentExtraction).specialty}</div>
                    </div>
                    <div className="rounded-xl bg-[#f8f7f3] px-3 py-2">
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#8b9994]">Date</div>
                      <div className="mt-1 text-[11.5px] font-semibold text-[#263f3c]">{findSlot(currentExtraction).dateLabel}</div>
                    </div>
                    <div className="rounded-xl bg-[#f8f7f3] px-3 py-2">
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#8b9994]">Time</div>
                      <div className="mt-1 text-[11.5px] font-semibold text-[#263f3c]">{findSlot(currentExtraction).timeLabel}</div>
                    </div>
                  </div>
                  <div className="mt-2 text-[10.5px] leading-4 text-[#7b8b86]">
                    {findSlot(currentExtraction).hospital} · {findSlot(currentExtraction).note}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onBook}
                  disabled={!humanConfirmed}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-4 py-2 text-[11px] font-bold text-white shadow-[0_8px_18px_rgba(198,93,59,0.22)] transition hover:bg-[#c65d3b] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <CalendarClock className="h-3.5 w-3.5" />
                  Confirm & book earliest safe slot
                </button>
                {!humanConfirmed && (
                  <p className="text-[10.5px] text-[#a44d37]">Tick the human-confirmation box in Step 2 to enable booking.</p>
                )}
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <AppointmentCard appointment={activeReferral.appointment} />
                {messages && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#e2dbcf] bg-[#fffdf9] p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7a8985]">Kannada · WhatsApp</div>
                        <MessageCircle className="h-3.5 w-3.5 text-[#2f7d5b]" />
                      </div>
                      <p className="mt-2 whitespace-pre-line text-[11px] leading-5 text-[#344b48]">{messages.kannada}</p>
                    </div>
                    <div className="rounded-2xl border border-[#e2dbcf] bg-[#fffdf9] p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7a8985]">English · SMS</div>
                        <MessageCircle className="h-3.5 w-3.5 text-[#2f7d5b]" />
                      </div>
                      <p className="mt-2 whitespace-pre-line text-[11px] leading-5 text-[#344b48]">{messages.english}</p>
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {activeReferral.status === "booked" && (
                    <button
                      type="button"
                      onClick={onSend}
                      className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#c65d3b]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send WhatsApp + SMS (simulated)
                    </button>
                  )}
                  {activeReferral.status === "reminded" && (
                    <button
                      type="button"
                      onClick={onCall}
                      className="inline-flex items-center gap-2 rounded-full bg-[#18302f] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#234642]"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Simulate no reply → IVR call
                    </button>
                  )}
                  {activeReferral.status === "called" && (
                    <>
                      <button
                        type="button"
                        onClick={onArrived}
                        className="inline-flex items-center gap-2 rounded-full bg-[#2f7d5b] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#276b4d]"
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        Patient arrived
                      </button>
                      <button
                        type="button"
                        onClick={onEscalate}
                        className="inline-flex items-center gap-2 rounded-full border border-[#e3b5aa] bg-[#fdf0ed] px-4 py-2 text-[11px] font-bold text-[#a43d2f] transition hover:bg-[#fbe4de]"
                      >
                        <PhoneMissed className="h-3.5 w-3.5" />
                        Still no arrival → escalate
                      </button>
                    </>
                  )}
                  {activeReferral.status === "escalated" && (
                    <button
                      type="button"
                      onClick={onArrived}
                      className="inline-flex items-center gap-2 rounded-full border border-[#cfe0d8] bg-[#f1f8f4] px-4 py-2 text-[11px] font-bold text-[#2f7d5b] transition hover:bg-[#e6f4ec]"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark arrived after ASHA follow-up
                    </button>
                  )}
                  {activeReferral.status === "arrived" && (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#b7dcc8] bg-[#eaf6ef] px-4 py-2 text-[11px] font-bold text-[#22674b]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Loop closed · referral arrived
                    </div>
                  )}
                </div>
                <p className="text-[10px] leading-4 text-[#8b9994]">
                  Messaging and slot availability are simulated. In production, this connects to WhatsApp/SMS, IVR, and the hospital slot system.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
            <div className="flex items-center justify-between">
              <SectionLabel>Audit trail</SectionLabel>
              {activeReferral && (
                <span className="text-[10px] font-semibold text-[#8b9994]">{activeReferral.timeline.length} events</span>
              )}
            </div>
            {activeReferral ? (
              <div className="mt-4">
                <TimelineList events={activeReferral.timeline} />
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-[#dcd4c7] bg-[#fbfaf6] p-6 text-center text-[11px] text-[#7b8b86]">
                The audit trail appears after the agent runs.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PilotView() {
  const weeks = [
    { week: "Week 1", title: "Discovery", detail: "Interview 3 ASHA/ANM workers, 2 PHC doctors, and 1 referral coordinator. Map the paper/phone workflow and baseline metrics." },
    { week: "Week 2", title: "MVP", detail: "End-to-end flow for high-risk maternal referrals. WhatsApp/SMS sandbox, closure dashboard, human review queue." },
    { week: "Week 3", title: "Shadow pilot", detail: "Run 20 shadow referrals with one PHC. Measure closure, time-to-appointment, and no-show. Fix the top three failure modes." },
    { week: "Week 4", title: "Pilot review", detail: "Finalize the 90-day protocol, security review, cost model, and the one-page measurement plan." },
  ];
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#e4dfd5] bg-[#0f3d3e] p-6 text-[#f7f3eb] shadow-[0_16px_40px_rgba(15,61,62,0.18)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a8c4be]">Pilot design</div>
            <h2 className="font-display mt-2 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              One PHC. One district hospital. 100 referrals. 90 days.
            </h2>
            <p className="mt-2 text-[12px] leading-5 text-[#c9ddd7]">
              The question is not whether the agent can extract a referral. It is whether more women reach the specialist, faster, with fewer no-shows.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#a8c4be]">Primary metric</div>
            <div className="mt-1 text-[24px] font-bold">Closure rate</div>
            <div className="mt-1 text-[11px] text-[#a8c4be]">Confirmed specialist arrival / total referrals</div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { label: "Closure", baseline: "45%", target: "65%", note: "+20 percentage points", icon: TrendingUp, tone: "text-[#2f7d5b]" },
          { label: "Median time to specialist", baseline: "9 days", target: "6 days", note: "-30%", icon: Timer, tone: "text-[#c65d3b]" },
          { label: "No-show rate", baseline: "32%", target: "24%", note: "-25%", icon: PhoneMissed, tone: "text-[#9a671d]" },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a8985]">{item.label}</div>
                <Icon className={cn("h-4 w-4", item.tone)} />
              </div>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-[16px] font-semibold text-[#8b9994] line-through decoration-[#c9beb0]">{item.baseline}</span>
                <ArrowRight className="mb-1 h-4 w-4 text-[#b6ada0]" />
                <span className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em] text-[#18302f]">{item.target}</span>
              </div>
              <div className={cn("mt-2 text-[11px] font-semibold", item.tone)}>{item.note}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
          <SectionLabel>Four-week run-in</SectionLabel>
          <div className="mt-4 space-y-3">
            {weeks.map((week, index) => (
              <div key={week.week} className="flex gap-3 rounded-xl border border-[#eee8dd] bg-[#fffdf9] p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef4f2] text-[11px] font-bold text-[#3f6b63]">
                  {index + 1}
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8b9994]">{week.week}</div>
                  <div className="text-[12.5px] font-bold text-[#263f3c]">{week.title}</div>
                  <p className="mt-0.5 text-[11px] leading-4 text-[#6f807b]">{week.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
            <SectionLabel>What we measure</SectionLabel>
            <div className="mt-3 space-y-2.5">
              {[
                ["Referral closure rate", "Confirmed specialist arrival / total referrals"],
                ["Time to specialist", "Median days from referral to appointment"],
                ["No-show rate", "Booked patients who did not arrive"],
                ["ASHA time saved", "Minutes saved per referral coordination"],
                ["Patient understanding", "Teach-back question at the appointment"],
              ].map(([label, detail]) => (
                <div key={label} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2f7d5b]" />
                  <div>
                    <div className="text-[11.5px] font-semibold text-[#263f3c]">{label}</div>
                    <div className="text-[10.5px] text-[#7b8b86]">{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[#e8d8c8] bg-[#fff8f0] p-4">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#a44d37]">
              <ShieldCheck className="h-4 w-4" />
              Guardrail
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#7d5a4e]">
              The agent does not diagnose, prescribe, or decide urgency on its own. A clinician or trained coordinator confirms the routing decision. Every action is logged.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditView({ referrals }: { referrals: Referral[] }) {
  const events = useMemo(
    () =>
      referrals
        .flatMap(referral =>
          referral.timeline.map(event => ({
            ...event,
            patient: referral.patientName,
            referralId: referral.id,
            status: referral.status,
          })),
        )
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()),
    [referrals],
  );
  return (
    <div className="rounded-2xl border border-[#e4dfd5] bg-white p-4 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <SectionLabel>All events</SectionLabel>
          <div className="mt-1 text-[12px] text-[#65746f]">{events.length} timestamped actions across {referrals.length} referrals.</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b7dcc8] bg-[#eaf6ef] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#22674b]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Audit-ready
        </span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              {["When", "Patient", "Event", "Detail", "Status"].map(header => (
                <th key={header} className="border-b border-[#e8e2d7] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#8b9994]">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.map(event => (
              <tr key={event.id} className="group">
                <td className="whitespace-nowrap border-b border-[#f0ece4] px-3 py-3 text-[10.5px] text-[#8b9994]">{formatDateTime(event.at)}</td>
                <td className="border-b border-[#f0ece4] px-3 py-3 text-[11.5px] font-semibold text-[#263f3c]">{event.patient}</td>
                <td className="border-b border-[#f0ece4] px-3 py-3 text-[11.5px] font-semibold text-[#263f3c]">{event.label}</td>
                <td className="border-b border-[#f0ece4] px-3 py-3 text-[10.5px] leading-4 text-[#6f807b]">{event.detail}</td>
                <td className="border-b border-[#f0ece4] px-3 py-3"><StatusPill status={event.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState<View>("desk");
  const [referrals, setReferrals] = useState<Referral[]>(loadInitialReferrals);
  const [selectedId, setSelectedId] = useState("ref-1001");
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>("happy");
  const [intakeText, setIntakeText] = useState(SCENARIOS[0].text);
  const [intakeSource, setIntakeSource] = useState("Sample referral · PHC Anekal");
  const [fileName, setFileName] = useState("");
  const [extraction, setExtraction] = useState<ExtractedReferral | null>(null);
  const [activeIntakeId, setActiveIntakeId] = useState<string | null>(null);
  const [humanConfirmed, setHumanConfirmed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(referrals));
    } catch {
      // Local storage may be unavailable in private preview.
    }
  }, [referrals]);

  useEffect(() => {
    document.title = "ReferralLoop — Closure desk";
  }, []);

  const activeReferral = referrals.find(referral => referral.id === activeIntakeId) ?? null;

  const updateReferral = (id: string, updater: (referral: Referral) => Referral) => {
    setReferrals(previous => previous.map(referral => (referral.id === id ? updater(referral) : referral)));
  };

  const loadScenario = (id: ScenarioId) => {
    const scenario = SCENARIOS.find(item => item.id === id);
    if (!scenario) return;
    setActiveScenario(id);
    setIntakeText(scenario.text);
    setIntakeSource(`Judge scenario · ${scenario.title}`);
    setFileName("");
    setExtraction(null);
    setActiveIntakeId(null);
    setHumanConfirmed(false);
    setProcessingStep(0);
    setView("intake");
    toast.success(`${scenario.title} loaded. Click Run agent.`);
  };

  const resetDemo = () => {
    const fresh = seedReferrals();
    setReferrals(fresh);
    setSelectedId("ref-1001");
    setView("desk");
    setActiveScenario("happy");
    setIntakeText(SCENARIOS[0].text);
    setIntakeSource("Sample referral · PHC Anekal");
    setFileName("");
    setExtraction(null);
    setActiveIntakeId(null);
    setHumanConfirmed(false);
    setIsProcessing(false);
    setProcessingStep(0);
    toast.success("Demo reset to the seeded pilot data.");
  };

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setIntakeSource(`Uploaded file · ${file.name}`);
    setExtraction(null);
    setActiveIntakeId(null);
    setHumanConfirmed(false);
    setActiveScenario(null);
    if (file.type.startsWith("text/")) {
      file.text().then(text => {
        setIntakeText(text);
        toast.success("Text referral loaded.");
      });
    } else {
      setIntakeText(SCENARIOS[0].text);
      toast.info("Demo OCR: using a sample referral for this upload.");
    }
    event.target.value = "";
  };

  const handleVoice = () => {
    setIntakeText(SCENARIOS[0].text);
    setIntakeSource("Voice note · simulated transcript");
    setFileName("");
    setExtraction(null);
    setActiveIntakeId(null);
    setHumanConfirmed(false);
    setActiveScenario(null);
    toast.success("Demo transcription loaded.");
  };

  const runAgent = async () => {
    if (!intakeText.trim() || isProcessing) return;
    setIsProcessing(true);
    setProcessingStep(0);
    setExtraction(null);
    setActiveIntakeId(null);
    setHumanConfirmed(false);
    setActiveScenario(null);
    for (let step = 1; step <= 4; step += 1) {
      await delay(300);
      setProcessingStep(step);
    }
    const extracted = extractReferral(intakeText);
    const referral = buildReferralFromExtraction(extracted, intakeSource);
    setReferrals(previous => [referral, ...previous]);
    setExtraction(extracted);
    setActiveIntakeId(referral.id);
    setSelectedId(referral.id);
    setIsProcessing(false);
    setProcessingStep(4);
    toast.success(
      extracted.missing.length
        ? "Extraction complete — the referral is held for missing information."
        : "Extraction complete — confirm urgency to book.",
    );
  };

  const bookReferral = (id: string) => {
    updateReferral(id, referral => {
      if (referral.appointment) return referral;
      const extracted = referral.extraction ?? (extraction && activeIntakeId === id ? extraction : null);
      if (!extracted) return referral;
      const appointment = findSlot(extracted);
      return {
        ...referral,
        status: "booked",
        appointment,
        daysToSpecialist: appointment.daysOut,
        updatedAt: nowIso(),
        timeline: [
          ...referral.timeline,
          timelineEvent(
            "Appointment booked",
            `${appointment.specialty}, ${appointment.hospital}, ${appointment.dateLabel} at ${appointment.timeLabel}.`,
            "good",
          ),
        ],
      };
    });
    toast.success("Appointment booked. The patient message is ready.");
  };

  const sendMessage = (id: string) => {
    updateReferral(id, referral => ({
      ...referral,
      status: "reminded",
      updatedAt: nowIso(),
      timeline: [
        ...referral.timeline,
        timelineEvent("Patient message sent", "Kannada WhatsApp and English SMS delivered (simulated)."),
      ],
    }));
    toast.success("Patient message sent (simulated).");
  };

  const callPatient = (id: string) => {
    updateReferral(id, referral => ({
      ...referral,
      status: "called",
      updatedAt: nowIso(),
      timeline: [
        ...referral.timeline,
        timelineEvent("No reply — IVR call placed", "Automated call placed; no confirmation yet.", "warn"),
      ],
    }));
    toast.info("IVR call placed (simulated).");
  };

  const markArrived = (id: string) => {
    updateReferral(id, referral => ({
      ...referral,
      status: "arrived",
      updatedAt: nowIso(),
      timeline: [
        ...referral.timeline,
        timelineEvent("Patient arrived", "Hospital confirmed arrival. Loop closed.", "good"),
      ],
    }));
    toast.success("Loop closed — the patient arrived.");
  };

  const escalate = (id: string) => {
    updateReferral(id, referral => ({
      ...referral,
      status: "escalated",
      updatedAt: nowIso(),
      assignedTo: "ASHA Lakshmamma",
      timeline: [
        ...referral.timeline,
        timelineEvent("Escalated to ASHA", "Patient did not arrive. ASHA Lakshmamma notified.", "danger"),
      ],
    }));
    toast.warning("Escalated to the ASHA for follow-up.");
  };

  const requestInfo = (id: string) => {
    updateReferral(id, referral => ({
      ...referral,
      updatedAt: nowIso(),
      timeline: [
        ...referral.timeline,
        timelineEvent(
          "Missing-information request sent",
          `Requested ${referral.missing.join(", ")} from PHC Anekal.`,
          "warn",
        ),
      ],
    }));
    toast.info("Missing-information request sent to the PHC.");
  };

  const handleDeskAction = (
    id: string,
    action: "book" | "send" | "call" | "arrived" | "escalate" | "request_info",
  ) => {
    if (action === "book") bookReferral(id);
    if (action === "send") sendMessage(id);
    if (action === "call") callPatient(id);
    if (action === "arrived") markArrived(id);
    if (action === "escalate") escalate(id);
    if (action === "request_info") requestInfo(id);
  };

  const resetIntake = () => {
    setIntakeText("");
    setIntakeSource("Pasted text");
    setFileName("");
    setExtraction(null);
    setActiveIntakeId(null);
    setHumanConfirmed(false);
    setActiveScenario(null);
    setProcessingStep(0);
  };

  return (
    <Shell view={view} onNavigate={setView} onReset={resetDemo}>
      {view === "desk" && (
        <>
          <ScenarioStrip activeScenario={activeScenario} onLoad={loadScenario} />
          <ClosureDesk
            referrals={referrals}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAction={handleDeskAction}
          />
        </>
      )}
      {view === "intake" && (
        <IntakeWorkspace
          intakeText={intakeText}
          setIntakeText={setIntakeText}
          intakeSource={intakeSource}
          setIntakeSource={setIntakeSource}
          fileName={fileName}
          setFileName={setFileName}
          activeScenario={activeScenario}
          onLoadScenario={loadScenario}
          onFile={handleFile}
          onVoice={handleVoice}
          onRun={runAgent}
          isProcessing={isProcessing}
          processingStep={processingStep}
          extraction={extraction}
          activeReferral={activeReferral}
          humanConfirmed={humanConfirmed}
          setHumanConfirmed={setHumanConfirmed}
          onBook={() => activeIntakeId && bookReferral(activeIntakeId)}
          onSend={() => activeIntakeId && sendMessage(activeIntakeId)}
          onCall={() => activeIntakeId && callPatient(activeIntakeId)}
          onArrived={() => activeIntakeId && markArrived(activeIntakeId)}
          onEscalate={() => activeIntakeId && escalate(activeIntakeId)}
          onRequestInfo={() => activeIntakeId && requestInfo(activeIntakeId)}
          onResetIntake={resetIntake}
        />
      )}
      {view === "pilot" && <PilotView />}
      {view === "audit" && <AuditView referrals={referrals} />}
    </Shell>
  );
}
