import {
  Activity,
  Inbox,
  LayoutDashboard,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  statusLabel,
  statusTone,
  urgencyLabel,
  urgencyTone,
  type ReferralStatus,
  type Tone,
  type Urgency,
} from "@/lib/referral";

export type View = "desk" | "intake" | "pilot" | "audit";

const NAV: Array<{ id: View; label: string; icon: typeof LayoutDashboard }> = [
  { id: "desk", label: "Closure desk", icon: LayoutDashboard },
  { id: "intake", label: "Intake workspace", icon: Inbox },
  { id: "pilot", label: "Pilot plan", icon: Target },
  { id: "audit", label: "Audit log", icon: ScrollText },
];

const VIEW_COPY: Record<View, { title: string; subtitle: string }> = {
  desk: {
    title: "Closure desk",
    subtitle: "Every referral, its next action, and whether the loop actually closed.",
  },
  intake: {
    title: "Intake workspace",
    subtitle: "Turn a messy referral into a structured, safe next step.",
  },
  pilot: {
    title: "Pilot plan",
    subtitle: "The 90-day measurement plan for one PHC and one district hospital.",
  },
  audit: {
    title: "Audit log",
    subtitle: "A timestamped record of every extraction, booking, message, and escalation.",
  },
};

export function Logo({
  compact = false,
  tone = "light",
}: {
  compact?: boolean;
  tone?: "light" | "dark";
}) {
  const mainColor = tone === "light" ? "text-[#f7f3eb]" : "text-[#18302f]";
  const subColor = tone === "light" ? "text-[#a8c4be]" : "text-[#7a8985]";
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e7a58f] bg-[#d97757]">
        <svg viewBox="0 0 40 40" className="h-6 w-6" aria-hidden="true">
          <path
            d="M11 16.5a10 10 0 0 1 17.2-4.2"
            fill="none"
            stroke="#fff7f2"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M29 23.5a10 10 0 0 1-17.2 4.2"
            fill="none"
            stroke="#fff7f2"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M28.5 12.3v5.2h-5.2" fill="none" stroke="#fff7f2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11.5 27.7v-5.2h5.2" fill="none" stroke="#fff7f2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="20" r="2.3" fill="#fff7f2" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className={cn("font-display text-[21px] font-semibold tracking-[-0.02em]", mainColor)}>
            ReferralLoop
          </div>
          <div className={cn("mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]", subColor)}>
            Care coordination
          </div>
        </div>
      )}
    </div>
  );
}

function toneClasses(tone: Tone) {
  switch (tone) {
    case "good":
      return "border-[#b7dcc8] bg-[#eaf6ef] text-[#22674b]";
    case "warn":
      return "border-[#ead2a3] bg-[#fbf4e4] text-[#8a5a13]";
    case "danger":
      return "border-[#efc0b7] bg-[#fdf0ed] text-[#a43d2f]";
    default:
      return "border-[#d7ded9] bg-[#f2f5f3] text-[#3f5b57]";
  }
}

export function StatusPill({ status }: { status: ReferralStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]",
        toneClasses(statusTone(status)),
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {statusLabel(status)}
    </span>
  );
}

export function UrgencyPill({ urgency }: { urgency: Urgency }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]",
        toneClasses(urgencyTone(urgency)),
      )}
    >
      {urgencyLabel(urgency)}
    </span>
  );
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "text-[10px] font-bold uppercase tracking-[0.18em] text-[#6f807b]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Shell({
  view,
  onNavigate,
  onReset,
  children,
}: {
  view: View;
  onNavigate: (view: View) => void;
  onReset: () => void;
  children: ReactNode;
}) {
  const copy = VIEW_COPY[view];
  return (
    <div className="min-h-screen bg-[#f6f4ef] text-[#18302f]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col bg-[#0f3d3e] px-5 py-6 text-[#f7f3eb] lg:flex">
        <div className="flex items-center justify-between">
          <Logo />
        </div>

        <div className="mt-10 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8fb0a9]">
          Workspace
        </div>
        <nav className="mt-3 space-y-1.5">
          {NAV.map(item => {
            const Icon = item.icon;
            const active = item.id === view;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition",
                  active
                    ? "bg-[#f6f4ef] text-[#0f3d3e] shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
                    : "text-[#c9ddd7] hover:bg-white/8 hover:text-white",
                )}
              >
                <Icon className={cn("h-[17px] w-[17px]", active ? "text-[#c65d3b]" : "text-[#8fb0a9]")} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/6 p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#a8c4be]">
            <Activity className="h-3.5 w-3.5 text-[#e7a58f]" />
            Pilot site
          </div>
          <div className="mt-2 text-[13px] font-semibold leading-5 text-[#f7f3eb]">
            Anekal PHC
            <span className="mx-1.5 text-[#6f928b]">→</span>
            District Hospital
          </div>
          <div className="mt-2 text-[11px] leading-4 text-[#9dbab3]">
            One referral type. One loop. 90 days.
          </div>
        </div>

        <div className="mt-auto space-y-3">
          <div className="flex items-start gap-2 rounded-xl border border-[#5d827b]/40 bg-[#0b3233] p-3 text-[11px] leading-4 text-[#b7d0ca]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#e7a58f]" />
            <span>
              Assistive workflow, not a diagnosis. Synthetic data only.
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#7fa29b]">
            <span>v0.1 · judge demo</span>
            <span className="rounded-full bg-[#d97757]/20 px-2 py-0.5 font-bold text-[#f1b29e]">DEMO</span>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-20 border-b border-[#e4dfd5] bg-[#f6f4ef]/92 px-4 py-4 backdrop-blur-md sm:px-7 lg:px-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="lg:hidden">
                <Logo compact />
              </div>
              <div className="min-w-0">
                <h1 className="font-display truncate text-[25px] font-semibold leading-tight tracking-[-0.02em] text-[#18302f] sm:text-[30px]">
                  {copy.title}
                </h1>
                <p className="mt-0.5 hidden text-[12.5px] leading-5 text-[#61716d] sm:block">
                  {copy.subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full border border-[#e7c1b3] bg-[#fdf0ea] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#a44d37] sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d97757]" />
                Judge demo
              </span>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d7ded9] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4d625e] transition hover:border-[#c65d3b] hover:text-[#a44d37]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset demo
              </button>
            </div>
          </div>

          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5 lg:hidden">
            {NAV.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold",
                    item.id === view
                      ? "bg-[#0f3d3e] text-white"
                      : "border border-[#d7ded9] bg-white text-[#4d625e]",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        <main className="px-4 py-5 sm:px-7 sm:py-7 lg:px-9 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
