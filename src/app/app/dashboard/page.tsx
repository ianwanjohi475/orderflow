import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/lib/auth";

export const metadata: Metadata = { title: "Dashboard" };

// Sample figures matching the approved design. Phase 3 replaces these with
// values computed from the seeded database and Recharts charts.
const STATS = [
  { label: "Orders today", value: "214", delta: "+12% vs avg", deltaColor: "#0E7D68", color: "#1B4DB1" },
  { label: "Auto-posted", value: "94.8%", delta: "+1.2 pts this week", deltaColor: "#0E7D68", color: "#16A085" },
  { label: "In exception queue", value: "7", delta: "3 older than 2h", deltaColor: "#C4560A", color: "#F5731E" },
  { label: "Avg processing time", value: "57 s", delta: "−9 s vs last week", deltaColor: "#0E7D68", color: "#1B4DB1" },
  { label: "Est. hours saved (July)", value: "213 h", delta: "≈ €5,900 in labor", deltaColor: "#7A8AA3", color: "#16A085" },
];

const DAYS = [
  { label: "Mon", autoH: "58%", manualH: "7%" },
  { label: "Tue", autoH: "76%", manualH: "6%" },
  { label: "Wed", autoH: "64%", manualH: "9%" },
  { label: "Thu", autoH: "88%", manualH: "5%" },
  { label: "Fri", autoH: "81%", manualH: "8%" },
  { label: "Sat", autoH: "30%", manualH: "3%" },
  { label: "Sun", autoH: "38%", manualH: "4%" },
];

const TOP_CUSTOMERS = [
  { name: "Bergmann Industrial", count: "96 orders", w: "92%", color: "#1B4DB1" },
  { name: "Van Dijk Wholesale", count: "74 orders", w: "71%", color: "#16A085" },
  { name: "Costa Building Supply", count: "61 orders", w: "59%", color: "#F5731E" },
  { name: "Müller & Sohn KG", count: "48 orders", w: "46%", color: "#1B4DB1" },
  { name: "Nordic Fasteners AB", count: "35 orders", w: "34%", color: "#16A085" },
];

const ATTENTION = [
  { order: "PO-8842", customer: "Bergmann Industrial", reason: "Low-confidence SKU + item out of stock", dot: "#F5A623", age: "38 min" },
  { order: "PO-8836", customer: "Costa Building Supply", reason: "Price mismatch on 2 lines vs price list C", dot: "#E14B4B", age: "1.2 h" },
  { order: "PO-8829", customer: "New sender (unknown domain)", reason: "Customer not matched — pick ERP account", dot: "#F5A623", age: "2.4 h" },
  { order: "PO-8814", customer: "Van Dijk Wholesale", reason: "Possible duplicate of PO-8791", dot: "#E14B4B", age: "3.1 h" },
];

const ACTIVITY = [
  { mark: "✓", bg: "rgba(22,160,133,0.12)", color: "#0E7D68", text: "PO-8848 from Müller & Sohn auto-posted to SAP (SO 4500128851)", time: "2 min" },
  { mark: "✓", bg: "rgba(22,160,133,0.12)", color: "#0E7D68", text: "PO-8847 (WhatsApp photo) extracted at 98% and auto-posted", time: "9 min" },
  { mark: "M", bg: "rgba(27,77,177,0.1)", color: "#1B4DB1", text: "Marta approved PO-8838 with corrected SKU — alias saved", time: "24 min" },
  { mark: "!", bg: "rgba(245,166,35,0.15)", color: "#B07607", text: "PO-8842 routed to exception inbox (2 validation flags)", time: "38 min" },
  { mark: "✓", bg: "rgba(22,160,133,0.12)", color: "#0E7D68", text: "Catalog synced from SAP — 4,218 products, 12 price changes", time: "1 h" },
  { mark: "✗", bg: "rgba(225,75,75,0.1)", color: "#E14B4B", text: "PO-8814 flagged as possible duplicate of PO-8791", time: "3 h" },
];

const CHANNELS = [
  { label: "Email", pct: "52%", color: "#1B4DB1" },
  { label: "PDF attachment", pct: "24%", color: "#16A085" },
  { label: "Excel", pct: "15%", color: "#F5731E" },
  { label: "WhatsApp", pct: "9%", color: "#12284B" },
];

const CARD_CLS =
  "rounded-[14px] bg-white shadow-[0_6px_18px_rgba(18,40,75,0.06)]";

export default async function DashboardPage() {
  const session = await auth();
  const firstName = (session?.user?.name ?? "there").split(" ")[0];
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <h1 className="font-display text-[21px] font-bold text-navy">
            Good morning, {firstName}
          </h1>
          <div className="mt-[3px] text-[13px] text-muted">
            {today} · 214 orders received so far today
          </div>
        </div>
        <span className="flex-1" />
        <button className="flex items-center gap-2 rounded-full border border-line bg-white px-[18px] py-[9px] text-[13.5px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          Last 7 days
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
        {STATS.map((st) => (
          <div
            key={st.label}
            className={`${CARD_CLS} p-[18px]`}
            style={{ borderTop: `3px solid ${st.color}` }}
          >
            <div className="text-[12.5px] font-semibold text-muted">
              {st.label}
            </div>
            <div className="mt-1.5 font-display text-[26px] font-bold text-navy">
              {st.value}
            </div>
            <div
              className="mt-1 text-xs font-bold"
              style={{ color: st.deltaColor }}
            >
              {st.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
        {/* Orders per day */}
        <div className={`${CARD_CLS} p-5`}>
          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-[14.5px] font-semibold text-navy">
              Orders per day
            </span>
            <div className="flex gap-3.5 text-xs text-muted">
              <span className="flex items-center gap-[5px]">
                <span className="h-[9px] w-[9px] rounded-[3px] bg-brand" />
                Auto-posted
              </span>
              <span className="flex items-center gap-[5px]">
                <span className="h-[9px] w-[9px] rounded-[3px] bg-amber" />
                Manual review
              </span>
            </div>
          </div>
          <div className="flex h-[150px] items-end gap-3">
            {DAYS.map((d) => (
              <div
                key={d.label}
                className="flex h-full flex-1 flex-col justify-end gap-0.5"
              >
                <div
                  className="rounded-t-[4px] bg-amber opacity-90"
                  style={{ height: d.manualH }}
                />
                <div
                  className="rounded-b-[4px] bg-brand"
                  style={{ height: d.autoH }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3 text-[11px] text-faint">
            {DAYS.map((d) => (
              <span key={d.label} className="flex-1 text-center">
                {d.label}
              </span>
            ))}
          </div>
        </div>

        {/* Channel donut */}
        <div className={`${CARD_CLS} p-5`}>
          <div className="mb-4 font-display text-[14.5px] font-semibold text-navy">
            Orders by channel
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div
              className="relative h-[150px] w-[150px] shrink-0 rounded-full"
              style={{
                background:
                  "conic-gradient(#1B4DB1 0 52%, #16A085 52% 76%, #F5731E 76% 91%, #12284B 91% 100%)",
              }}
            >
              <div className="absolute inset-8 flex flex-col items-center justify-center rounded-full bg-white">
                <span className="font-display text-xl font-bold text-navy">
                  1,412
                </span>
                <span className="text-[11px] text-muted">this week</span>
              </div>
            </div>
            <div className="flex flex-col gap-[9px] text-[13px]">
              {CHANNELS.map((c) => (
                <span key={c.label} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-[3px]"
                    style={{ background: c.color }}
                  />
                  {c.label} · {c.pct}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Top customers */}
        <div className={`${CARD_CLS} p-5`}>
          <div className="mb-4 font-display text-[14.5px] font-semibold text-navy">
            Top customers this week
          </div>
          <div className="flex flex-col gap-3">
            {TOP_CUSTOMERS.map((tc) => (
              <div key={tc.name}>
                <div className="mb-1 flex justify-between text-[12.5px]">
                  <span className="font-semibold text-ink">{tc.name}</span>
                  <span className="text-muted">{tc.count}</span>
                </div>
                <div className="h-2 rounded-full bg-line-row">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: tc.w, background: tc.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Needs attention + activity */}
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(340px,1fr))]">
        <div className={`${CARD_CLS} overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-line-row px-5 py-4">
            <span className="font-display text-[14.5px] font-semibold text-navy">
              Needs attention
            </span>
            <Link
              href="/app/exceptions"
              className="text-[13px] font-semibold text-brand hover:text-teal"
            >
              Open exception inbox →
            </Link>
          </div>
          {ATTENTION.map((at) => (
            <div
              key={at.order}
              className="flex items-center gap-3 border-b border-line-row px-5 py-[13px]"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: at.dot }}
              />
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-semibold text-navy">
                  {at.order} · {at.customer}
                </div>
                <div className="text-[12.5px] text-muted">{at.reason}</div>
              </div>
              <span className="whitespace-nowrap text-xs text-faint">
                {at.age}
              </span>
              <Link
                href="/app/orders"
                className="whitespace-nowrap rounded-full border-[1.5px] border-line-input px-3.5 py-1.5 text-[12.5px] font-semibold text-brand transition-all hover:border-brand hover:bg-mist"
              >
                Review
              </Link>
            </div>
          ))}
        </div>

        <div className={`${CARD_CLS} overflow-hidden`}>
          <div className="border-b border-line-row px-5 py-4 font-display text-[14.5px] font-semibold text-navy">
            Recent activity
          </div>
          {ACTIVITY.map((ac) => (
            <div
              key={ac.text}
              className="flex gap-3 border-b border-line-row px-5 py-3"
            >
              <span
                className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{ background: ac.bg, color: ac.color }}
              >
                {ac.mark}
              </span>
              <div className="flex-1 text-[13px] leading-[1.45] text-ink">
                {ac.text}
              </div>
              <span className="whitespace-nowrap text-[11.5px] text-faint">
                {ac.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
