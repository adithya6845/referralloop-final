import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  FileWarning,
  HeartPulse,
  MessageCircle,
  PhoneCall,
  PhoneMissed,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Timer,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";
import { Logo } from "@/components/Shell";

const steps = [
  {
    number: "01",
    title: "Intake the messy version",
    detail: "Paste a referral, upload a PDF or photo, or use a voice note in a local language.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Extract with sources",
    detail: "Pull out the patient, reason, urgency, language, and missing fields. Show the source line for every value.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Book and message",
    detail: "Find the earliest safe slot, book it, and send a Kannada or English WhatsApp/SMS with what to bring.",
    icon: CalendarClock,
  },
  {
    number: "04",
    title: "Close the loop",
    detail: "Track arrival. If she does not arrive, call and escalate to the ASHA or ANM. Every step is logged.",
    icon: CheckCircle2,
  },
];

const scenarios = [
  {
    title: "Happy path",
    label: "High-risk pregnancy",
    detail: "A 32-week referral with Hb 7.8 becomes an urgent slot, a Kannada message, and a confirmed arrival.",
    icon: CheckCircle2,
    color: "text-[#2f7d5b]",
    bg: "bg-[#eaf6ef]",
  },
  {
    title: "Missing information",
    label: "Diabetic foot",
    detail: "The agent holds the referral until HbA1c and creatinine arrive. It does not guess and does not book.",
    icon: FileWarning,
    color: "text-[#9a671d]",
    bg: "bg-[#fbf4e4]",
  },
  {
    title: "Lost to follow-up",
    label: "Abnormal cervical screening",
    detail: "The patient does not reply. The agent calls, sees no arrival, and escalates to the ASHA.",
    icon: PhoneMissed,
    color: "text-[#a43d2f]",
    bg: "bg-[#fdf0ed]",
  },
];

export default function Landing() {
  useEffect(() => {
    document.title = "ReferralLoop — Make every referral close the loop";
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-[#18302f]">
      <header className="sticky top-0 z-30 border-b border-[#e4dfd5]/80 bg-[#f6f4ef]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center">
            <Logo tone="dark" />
          </Link>
          <nav className="hidden items-center gap-7 text-[12px] font-semibold text-[#5d6f6a] md:flex">
            <a href="#problem" className="transition hover:text-[#c65d3b]">Problem</a>
            <a href="#how" className="transition hover:text-[#c65d3b]">How it works</a>
            <a href="#product" className="transition hover:text-[#c65d3b]">Product</a>
            <a href="#safety" className="transition hover:text-[#c65d3b]">Safety</a>
          </nav>
          <Link
            href="/app"
            className="inline-flex items-center gap-2 rounded-full bg-[#18302f] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#234642]"
          >
            Open the app
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#f4d3c5]/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-40 h-[380px] w-[380px] rounded-full bg-[#cfe0d8]/50 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e7c1b3] bg-[#fdf0ea] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#a44d37]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Assistive workflow · not a diagnosis
              </div>
              <h1 className="font-display mt-5 text-[44px] font-semibold leading-[0.98] tracking-[-0.035em] text-[#18302f] sm:text-[56px] lg:text-[64px]">
                A referral is a piece of paper.
                <br />
                Make it a <span className="text-[#c65d3b]">closed loop.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#5d6f6a] sm:text-[16px]">
                ReferralLoop turns a messy hospital referral into a booked appointment, a local-language patient message, and a tracked outcome. If the patient does not arrive, it escalates to the ASHA or ANM.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/app"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-5 py-3 text-[12px] font-bold text-white shadow-[0_12px_28px_rgba(198,93,59,0.25)] transition hover:bg-[#c65d3b]"
                >
                  <PlayCircle className="h-4 w-4" />
                  Open the live demo
                </Link>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d7ded9] bg-white px-5 py-3 text-[12px] font-bold text-[#315a4d] transition hover:border-[#c65d3b] hover:text-[#a44d37]"
                >
                  See how it works
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-[#6f807b]">
                <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#2f7d5b]" /> Works on WhatsApp, SMS, and IVR</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#2f7d5b]" /> Kannada and English previews</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#2f7d5b]" /> Human confirmation before booking</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[500px]">
              <div className="absolute -left-5 top-8 hidden w-[250px] rotate-[-6deg] rounded-2xl border border-[#e4dfd5] bg-white/80 p-4 shadow-[0_18px_50px_rgba(24,48,47,0.08)] sm:block">
                <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8b9994]">Paper referral</div>
                <div className="mt-2 text-[12px] font-bold text-[#344b48]">PHC Anekal</div>
                <div className="mt-1 text-[10px] leading-4 text-[#7b8b86]">
                  Patient: Sushma Devi, 28F<br />
                  Reason: High-risk pregnancy<br />
                  Hb 7.8 g/dL · 32 weeks
                </div>
                <div className="mt-3 h-1.5 w-2/3 rounded-full bg-[#eee8dd]" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#eee8dd]" />
              </div>

              <div className="relative ml-auto w-[90%] rotate-[1.5deg] rounded-[26px] border border-[#dfd7ca] bg-white p-4 shadow-[0_28px_70px_rgba(24,48,47,0.16)] sm:w-[86%]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8b9994]">Referral #1042</div>
                    <div className="font-display mt-1 text-[22px] font-semibold leading-tight text-[#18302f]">Sushma Devi</div>
                    <div className="mt-1 text-[10px] text-[#7b8b86]">28y · Female · Kannada</div>
                  </div>
                  <span className="rounded-full border border-[#efc0b7] bg-[#fdf0ed] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-[#a43d2f]">Urgent</span>
                </div>

                <div className="mt-3 rounded-2xl bg-[#f8f7f3] p-3">
                  <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8b9994]">Referral reason</div>
                  <div className="mt-1 text-[11px] leading-5 text-[#344b48]">High-risk pregnancy, 32 weeks, Hb 7.8 g/dL, previous C-section.</div>
                </div>

                <div className="mt-3 rounded-2xl border border-[#cfe0d8] bg-[#f1f8f4] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#3f7b65]">Booked</div>
                      <div className="mt-1 text-[12px] font-bold text-[#18302f]">Obstetrics & Gynecology</div>
                      <div className="mt-0.5 text-[10px] text-[#55726a]">District Hospital, Anekal</div>
                    </div>
                    <div className="text-right text-[10px] font-bold text-[#2f7d5b]">Sun, 27 Dec<br />10:30 AM</div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  {[
                    { label: "Referral read and structured", done: true },
                    { label: "Kannada WhatsApp + English SMS sent", done: true },
                    { label: "Patient arrived · loop closed", done: true },
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-2 text-[10.5px] text-[#42665b]">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2f7d5b] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-3 right-2 inline-flex items-center gap-2 rounded-full border border-[#b7dcc8] bg-[#eaf6ef] px-3 py-1.5 text-[10px] font-bold text-[#22674b] shadow-[0_10px_24px_rgba(24,48,47,0.12)]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Loop closed
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-5 pb-12">
            <div className="grid gap-3 rounded-2xl border border-[#e4dfd5] bg-white/70 p-4 sm:grid-cols-4">
              {[
                { value: "3", label: "judge scenarios" },
                { value: "36h", label: "demo build" },
                { value: "0", label: "diagnoses made" },
                { value: "90d", label: "pilot plan" },
              ].map(item => (
                <div key={item.label} className="border-[#eee8dd] px-3 py-1 sm:border-l sm:first:border-l-0">
                  <div className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-[#18302f]">{item.value}</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8b9994]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="problem" className="border-y border-[#e4dfd5] bg-[#fffdf9] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c65d3b]">The gap after the slip</div>
              <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#18302f] sm:text-[42px]">
                The referral is not the problem. The gap after it is.
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-[#65746f]">
                In public hospitals, a referral is often a slip, a phone call, or a WhatsApp message that nobody closes. The patient leaves with a folder of reports. The specialist never receives the full story. Nobody knows whether she arrived.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: ClipboardList,
                  title: "The slip leaves. The data doesn't.",
                  detail: "Patient details, urgency, tests, and language are trapped in paper, photos, and voice notes.",
                },
                {
                  icon: PhoneMissed,
                  title: "Nobody owns the next step.",
                  detail: "The PHC assumes the hospital will call. The hospital assumes the patient will come. The ASHA finds out late.",
                },
                {
                  icon: CircleAlert,
                  title: "No one knows if she arrived.",
                  detail: "A referral without a confirmed arrival is not a closed loop. It is a hope.",
                },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-[#e4dfd5] bg-white p-5 shadow-[0_10px_28px_rgba(24,48,47,0.035)]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fbe8df] text-[#c65d3b]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 text-[14px] font-bold text-[#18302f]">{item.title}</h3>
                    <p className="mt-2 text-[12px] leading-5 text-[#6f807b]">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how" className="bg-[#0f3d3e] py-16 text-[#f7f3eb] sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e7a58f]">How it works</div>
                <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[42px]">
                  Four steps. One closed loop.
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3 py-1.5 text-[10px] font-semibold text-[#c9ddd7]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#e7a58f]" />
                Human-in-the-loop by design
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(step => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-[0.16em] text-[#e7a58f]">{step.number}</span>
                      <Icon className="h-5 w-5 text-[#a8c4be]" />
                    </div>
                    <h3 className="mt-5 text-[15px] font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-[11.5px] leading-5 text-[#b7d0ca]">{step.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="product" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c65d3b]">The product</div>
                <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#18302f] sm:text-[42px]">
                  A calm desk for the work after the referral.
                </h2>
                <p className="mt-3 text-[14px] leading-6 text-[#65746f]">
                  A referral coordinator sees every referral, its next action, and whether the loop closed. No black-box diagnosis. Just the work that makes care reach the patient.
                </p>
              </div>
              <Link href="/app" className="inline-flex items-center gap-2 rounded-full border border-[#d7ded9] bg-white px-4 py-2 text-[11px] font-bold text-[#315a4d] transition hover:border-[#c65d3b] hover:text-[#a44d37]">
                Open the app
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 overflow-hidden rounded-[26px] border border-[#dcd4c7] bg-[#e9e4da] p-2 shadow-[0_30px_80px_rgba(24,48,47,0.16)] sm:p-3">
              <div className="flex items-center gap-2 rounded-t-[18px] border-b border-[#dcd4c7] bg-[#f3efe7] px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d97757]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e7c88f]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#8fb0a9]" />
                <div className="ml-2 flex-1 rounded-full bg-white/70 px-3 py-1 text-[9px] text-[#8b9994]">
                  referralloop.app/closure-desk
                </div>
              </div>
              <img
                src="/images/closure-desk.png"
                alt="ReferralLoop closure desk with referral queue, selected referral, appointment, and closure timeline"
                className="block w-full rounded-b-[18px]"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="border-y border-[#e4dfd5] bg-[#fffdf9] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c65d3b]">Judge demo mode</div>
              <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#18302f] sm:text-[42px]">
                Three scenarios. One live app.
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-[#65746f]">
                Open the app and click a scenario. Each one takes you through a different part of the loop in under three minutes.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {scenarios.map(scenario => {
                const Icon = scenario.icon;
                return (
                  <Link
                    key={scenario.title}
                    href="/app"
                    className="group rounded-2xl border border-[#e4dfd5] bg-white p-5 shadow-[0_10px_28px_rgba(24,48,47,0.035)] transition hover:-translate-y-0.5 hover:border-[#d97757] hover:shadow-[0_18px_40px_rgba(24,48,47,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className={`flex h-9 w-9 items-center justify-center rounded-full ${scenario.bg} ${scenario.color}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <ChevronRight className="h-4 w-4 text-[#b6ada0] transition group-hover:translate-x-0.5 group-hover:text-[#c65d3b]" />
                    </div>
                    <div className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b9994]">{scenario.label}</div>
                    <h3 className="mt-1 text-[16px] font-bold text-[#18302f]">{scenario.title}</h3>
                    <p className="mt-2 text-[12px] leading-5 text-[#6f807b]">{scenario.detail}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c65d3b]">The 90-day test</div>
              <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#18302f] sm:text-[42px]">
                The demo is not the point. The closure rate is.
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-[#65746f]">
                One PHC. One district hospital. 100 referrals over 90 days. Measure against the paper referral baseline.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Closure", value: "+20 pp", icon: TrendingUp, color: "text-[#2f7d5b]" },
                  { label: "Time to specialist", value: "-30%", icon: Timer, color: "text-[#c65d3b]" },
                  { label: "No-shows", value: "-25%", icon: PhoneMissed, color: "text-[#9a671d]" },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl border border-[#e4dfd5] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8b9994]">{item.label}</div>
                        <Icon className={`h-4 w-4 ${item.color}`} />
                      </div>
                      <div className="font-display mt-3 text-[30px] font-semibold leading-none tracking-[-0.03em] text-[#18302f]">{item.value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[26px] border border-[#e4dfd5] bg-[#0f3d3e] p-6 text-[#f7f3eb] shadow-[0_24px_60px_rgba(15,61,62,0.18)]">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#e7a58f]">
                <HeartPulse className="h-4 w-4" />
                First wedge
              </div>
              <h3 className="font-display mt-3 text-[28px] font-semibold leading-tight tracking-[-0.02em]">
                High-risk maternal referrals in Karnataka.
              </h3>
              <p className="mt-3 text-[12px] leading-5 text-[#c9ddd7]">
                Start where delay is dangerous and the loop is visible: a high-risk pregnancy referral from a PHC or ASHA to a district hospital. Then expand to cancer, TB, diabetes, and surgery.
              </p>
              <div className="mt-5 space-y-2.5">
                {[
                  "ASHA or PHC doctor uploads the referral",
                  "Agent extracts and checks missing fields",
                  "Earliest safe slot is booked",
                  "Kannada WhatsApp/SMS is sent",
                  "No reply becomes an IVR call",
                  "No arrival becomes an ASHA escalation",
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 text-[11.5px] leading-5 text-[#d6e6e1]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e7a58f]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="safety" className="border-y border-[#e4dfd5] bg-[#fffdf9] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c65d3b]">Safety by design</div>
              <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#18302f] sm:text-[42px]">
                Assistive, not autonomous.
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-[#65746f]">
                The agent does the administrative work. It does not diagnose, prescribe, or decide urgency on its own. A clinician or trained coordinator confirms the routing decision.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#efc0b7] bg-[#fdf7f4] p-5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#a43d2f]">
                  <X className="h-4 w-4" />
                  What it never does
                </div>
                <div className="mt-3 space-y-2.5 text-[12px] leading-5 text-[#7d5a4e]">
                  {["Diagnose a condition", "Prescribe or change treatment", "Book without human confirmation", "Send clinical advice over WhatsApp", "Use real patient data in the demo"].map(item => (
                    <div key={item} className="flex items-start gap-2">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b4433b]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#b7dcc8] bg-[#f3faf6] p-5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#22674b]">
                  <ShieldCheck className="h-4 w-4" />
                  What it always does
                </div>
                <div className="mt-3 space-y-2.5 text-[12px] leading-5 text-[#42665b]">
                  {["Shows the source snippet for every extracted field", "Holds a referral when required fields are missing", "Requires human confirmation before booking", "Logs every action with a timestamp", "Escalates non-arrival to a named ASHA or ANM"].map(item => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2f7d5b]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4d3c5]/40 blur-3xl" />
          <div className="relative mx-auto max-w-3xl px-5 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e7c1b3] bg-[#fdf0ea] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#a44d37]">
              <Stethoscope className="h-3.5 w-3.5" />
              Built for healthcare hackathons
            </div>
            <h2 className="font-display mt-5 text-[38px] font-semibold leading-[1.02] tracking-[-0.035em] text-[#18302f] sm:text-[50px]">
              Make every referral close the loop.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[14px] leading-6 text-[#65746f]">
              Open the live app, pick a scenario, and walk a referral from a messy note to a confirmed arrival in under three minutes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-full bg-[#d97757] px-5 py-3 text-[12px] font-bold text-white shadow-[0_12px_28px_rgba(198,93,59,0.25)] transition hover:bg-[#c65d3b]"
              >
                <PlayCircle className="h-4 w-4" />
                Open the live demo
              </Link>
              <a
                href="/Healthcare_Hackathon_Playbook_2027.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d7ded9] bg-white px-5 py-3 text-[12px] font-bold text-[#315a4d] transition hover:border-[#c65d3b] hover:text-[#a44d37]"
              >
                Read the playbook
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e4dfd5] bg-[#fffdf9]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6">
          <Logo tone="dark" />
          <div className="text-[10.5px] leading-4 text-[#8b9994]">
            Assistive workflow, not a diagnosis. Synthetic demo data. Messaging and slot availability are simulated.
          </div>
          <div className="flex items-center gap-4 text-[10px] font-semibold text-[#7b8b86]">
            <Link href="/app" className="hover:text-[#c65d3b]">App</Link>
            <a href="#safety" className="hover:text-[#c65d3b]">Safety</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#c65d3b]">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
