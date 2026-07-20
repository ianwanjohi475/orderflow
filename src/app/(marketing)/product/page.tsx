import type { Metadata } from "next";
import { Blob, Check } from "@/components/marketing/blob";
import { CtaBanner } from "@/components/marketing/cta-banner";

export const metadata: Metadata = {
  title: "Product",
  description:
    "From messy inbox to posted order — how OrderFlow captures, extracts, matches, validates, reviews, and confirms every purchase order.",
};

function PipeIcon({ paths }: { paths: string[] }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const P = {
  inbox: ["M22 12h-6l-2 3h-4l-2-3H2", "M5 5h14l3 7v7H2v-7z"],
  scan: ["M3 7V5a2 2 0 0 1 2-2h2", "M17 3h2a2 2 0 0 1 2 2v2", "M21 17v2a2 2 0 0 1-2 2h-2", "M7 21H5a2 2 0 0 1-2-2v-2", "M7 12h10"],
  tag: ["M12 2H2v10l9.3 9.3a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8z", "M7 7h.01"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "m9 12 2 2 4-4"],
  person: ["M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
  db: ["M4 5.5C4 3.8 7.6 2.5 12 2.5s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13", "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"],
};

const PIPELINE = [
  { title: "Inbox", sub: "email · PDF · Excel · WhatsApp", paths: P.inbox, color: "#1B4DB1", blobBg: "rgba(27,77,177,0.1)" },
  { title: "Extraction", sub: "every line item read", paths: P.scan, color: "#16A085", blobBg: "rgba(22,160,133,0.12)" },
  { title: "Catalog & price match", sub: "SKUs + pricing rules", paths: P.tag, color: "#F5731E", blobBg: "rgba(245,115,30,0.12)" },
  { title: "ERP validation", sub: "stock · credit · duplicates", paths: P.shield, color: "#1B4DB1", blobBg: "rgba(27,77,177,0.1)" },
  { title: "Review if needed", sub: "Exception Inbox (~5%)", paths: P.person, color: "#F5731E", blobBg: "rgba(245,115,30,0.12)" },
  { title: "Posted to ERP", sub: "draft sales order", paths: P.db, color: "#16A085", blobBg: "rgba(22,160,133,0.12)" },
];

type RowKind = "ok" | "warn" | "info" | "err";

interface MockRow {
  dot: string;
  text: string;
  chip: string;
  kind: RowKind;
}

const KINDS: Record<RowKind, { chipBg: string; chipColor: string }> = {
  ok: { chipBg: "rgba(22,160,133,0.12)", chipColor: "#0E7D68" },
  warn: { chipBg: "rgba(245,166,35,0.15)", chipColor: "#B07607" },
  info: { chipBg: "rgba(27,77,177,0.1)", chipColor: "#1B4DB1" },
  err: { chipBg: "rgba(225,75,75,0.1)", chipColor: "#E14B4B" },
};

const g = (dot: string, text: string, chip: string, kind: RowKind): MockRow => ({ dot, text, chip, kind });

interface Section {
  chip: string;
  chipBg: string;
  chipColor: string;
  reverse: boolean;
  bg: string;
  title: string;
  url: string;
  body: string;
  points: string[];
  mockTitle: string;
  mockRows: MockRow[];
}

const SECTIONS: Section[] = [
  {
    chip: "Capture", chipBg: "rgba(27,77,177,0.08)", chipColor: "#1B4DB1", reverse: false, bg: "#ffffff",
    title: "Every channel your customers already use", url: "app.orderflow.io/inbox",
    body: "No portal to push customers into. OrderFlow connects to the mailbox and WhatsApp number where POs already land, and treats a photographed handwritten list the same as a tidy Excel file.",
    points: ["Gmail, Outlook, and IMAP inbox connectors", "PDF, Excel, CSV, and image attachments", "WhatsApp Business intake with photo OCR"],
    mockTitle: "Incoming — last 20 minutes",
    mockRows: [
      g("#1B4DB1", "bestellung_8842.pdf · Bergmann Industrial", "PDF", "info"),
      g("#12284B", "Photo of order list · Costa Building", "WhatsApp", "info"),
      g("#F5731E", "weekly_order.xlsx · Nordic Fasteners", "Excel", "info"),
      g("#1B4DB1", '"Please send usual 40 crates…" · Müller', "Email", "info"),
    ],
  },
  {
    chip: "Extract", chipBg: "rgba(22,160,133,0.1)", chipColor: "#0E7D68", reverse: true, bg: "#F7F9FC",
    title: "Line items with a confidence score on every field", url: "app.orderflow.io/review",
    body: "The AI reads quantities, units, part numbers, delivery dates, and free-text notes — and tells you exactly how sure it is about each one, so trust is never a guess.",
    points: ["Per-line and per-field confidence scores", "Handles multi-language documents", "Original document kept side by side, always"],
    mockTitle: "PO-8842 — extracted lines",
    mockRows: [
      g("#16A085", 'VLV-2200 · Ball valve 2" brass · 40 pc', "99%", "ok"),
      g("#16A085", "GSK-118 · Gasket set NBR · 200 pc", "99%", "ok"),
      g("#F5A623", '"Prd 441-B Kupplung" · 60 pc', "87%", "warn"),
      g("#16A085", "HOS-509 · Hydraulic hose DN12 · 12 pc", "98%", "ok"),
    ],
  },
  {
    chip: "Match", chipBg: "rgba(245,115,30,0.1)", chipColor: "#C4560A", reverse: false, bg: "#ffffff",
    title: "Customer part numbers become your SKUs", url: "app.orderflow.io/catalog",
    body: 'Customers order in their own language — internal part numbers, misspellings, "the usual." The alias engine maps all of it to your catalog, and every correction you make becomes a permanent rule.',
    points: ["Alias memory per customer", "Suggested matches ranked by confidence", "Learns from every human correction"],
    mockTitle: "Alias map — Bergmann Industrial",
    mockRows: [
      g("#F5731E", '"Prd 441-B Kupplung" → PRD-441B', "Saved alias", "ok"),
      g("#F5731E", '"Kugelhahn 2 Zoll" → VLV-2200', "Saved alias", "ok"),
      g("#F5A623", '"Schlauch 12er" → 2 candidates', "Confirm", "warn"),
      g("#F5731E", '"Dichtung klein" → GSK-118', "Saved alias", "ok"),
    ],
  },
  {
    chip: "Validate", chipBg: "rgba(27,77,177,0.08)", chipColor: "#1B4DB1", reverse: true, bg: "#F7F9FC",
    title: "Checked against live ERP data before it can post", url: "app.orderflow.io/validation",
    body: "Price lists, stock levels, credit limits, and open orders are read straight from your ERP at the moment of validation — so a bad order is stopped before it exists.",
    points: ["Prices verified against the customer’s price list", "Stock and credit-limit checks in real time", "Duplicate PO detection across 90 days"],
    mockTitle: "Validation — PO-8842",
    mockRows: [
      g("#16A085", "Customer matched: SAP 100482", "Pass", "ok"),
      g("#16A085", "All prices match price list B", "Pass", "ok"),
      g("#E14B4B", "HOS-509: 0 on hand, 12 needed", "Flag", "err"),
      g("#16A085", "No duplicate in last 90 days", "Pass", "ok"),
    ],
  },
  {
    chip: "Review", chipBg: "rgba(245,115,30,0.1)", chipColor: "#C4560A", reverse: false, bg: "#ffffff",
    title: "Humans see only the orders that need them", url: "app.orderflow.io/exceptions",
    body: "Clean orders never wait for a person. The ~5% with a flag land in the Exception Inbox with the original document, the extracted data, and the exact problem highlighted — most are resolved in under a minute.",
    points: ["One queue, sorted by age and value", "Fix, approve, and post in one screen", "Every decision recorded in the audit trail"],
    mockTitle: "Exception inbox — open",
    mockRows: [
      g("#F5A623", "PO-8842 · low-confidence SKU", "38 min", "warn"),
      g("#E14B4B", "PO-8836 · price mismatch, 2 lines", "1.2 h", "err"),
      g("#F5A623", "PO-8829 · unknown sender", "2.4 h", "warn"),
      g("#E14B4B", "PO-8814 · possible duplicate", "3.1 h", "err"),
    ],
  },
  {
    chip: "Confirm", chipBg: "rgba(22,160,133,0.1)", chipColor: "#0E7D68", reverse: true, bg: "#F7F9FC",
    title: "The customer hears back before they can ask", url: "app.orderflow.io/confirmations",
    body: "The moment an order posts, OrderFlow sends a confirmation to the sender with your ERP order number, quantities, and expected dates — closing the loop that manual entry always leaves open.",
    points: ["Branded confirmation emails, automatic", "Includes ERP order number and dates", "Flags substitutions and backorders clearly"],
    mockTitle: "Confirmations sent today",
    mockRows: [
      g("#16A085", "SO 4500128851 → Müller & Sohn", "Sent 09:53", "ok"),
      g("#16A085", "SO 4500128850 → Costa Building", "Sent 09:48", "ok"),
      g("#16A085", "SO 4500128849 → Nordic Fasteners", "Sent 09:32", "ok"),
      g("#F5A623", "PO-8842 → pending review", "Held", "warn"),
    ],
  },
];

export default function ProductPage() {
  return (
    <>
      {/* Hero + pipeline */}
      <section className="overflow-hidden bg-gradient-to-b from-cream to-white px-6 pb-[clamp(48px,6vw,72px)] pt-[clamp(56px,7vw,90px)]">
        <div className="mx-auto max-w-site">
          <div className="mb-14 max-w-[720px]">
            <h1 className="mb-4 font-display text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.15] tracking-[-0.02em] text-navy [text-wrap:pretty]">
              From messy inbox to posted order — here&apos;s the whole trip.
            </h1>
            <p className="text-lg leading-relaxed text-slate2">
              OrderFlow is the adapter between how customers send orders and how
              your ERP wants them. It replaces the retyping, not your ERP.
            </p>
          </div>
          <div className="overflow-x-auto rounded-[18px] border border-line bg-white p-[32px_28px] shadow-cardLg">
            <div className="flex min-w-[860px] items-stretch">
              {PIPELINE.map((pp, i) => {
                const hasArrow = i < PIPELINE.length - 1;
                return (
                  <div
                    key={pp.title}
                    className="flex items-center"
                    style={{ flex: hasArrow ? "1 1 0%" : "0 0 auto" }}
                  >
                    <div className="flex-1 text-center">
                      <div className="relative mx-auto mb-3 h-[74px] w-[74px]">
                        <span
                          className="absolute inset-0"
                          style={{
                            background: pp.blobBg,
                            borderRadius: "54% 46% 50% 50% / 48% 54% 46% 52%",
                          }}
                        />
                        <span
                          className="absolute inset-0 flex items-center justify-center"
                          style={{ color: pp.color }}
                        >
                          <PipeIcon paths={pp.paths} />
                        </span>
                      </div>
                      <div className="font-display text-[13.5px] font-semibold leading-[1.3] text-navy">
                        {pp.title}
                      </div>
                      <div className="mt-[3px] text-[11.5px] text-muted">
                        {pp.sub}
                      </div>
                    </div>
                    {hasArrow && (
                      <div className="mb-[34px] flex items-center px-1.5">
                        <span className="relative h-[2.5px] w-[26px] rounded-full bg-line-arrow">
                          <span className="absolute -top-[3.5px] right-[-1px] h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-line-arrow" />
                          <span
                            className="absolute -inset-px rounded-full"
                            style={{
                              background: pp.color,
                              animation: `flowPulse 2.2s ease-in-out infinite ${i * 0.35}s`,
                            }}
                          />
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-[22px] flex flex-wrap justify-center gap-6 text-[12.5px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-[9px] w-[9px] rounded-full bg-teal" />
                ~95% of orders take the automatic path
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-[9px] w-[9px] rounded-full bg-orange" />
                ~5% detour through the Exception Inbox
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating sections */}
      {SECTIONS.map((sec) => (
        <section
          key={sec.chip}
          className="px-6 py-[clamp(48px,6vw,84px)]"
          style={{ background: sec.bg }}
        >
          <div
            className={`mx-auto flex max-w-[1140px] flex-wrap items-center gap-12 ${
              sec.reverse ? "flex-row-reverse" : ""
            }`}
          >
            <div className="min-w-[300px] flex-[1_1_380px]">
              <div
                className="mb-[18px] inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.05em]"
                style={{ background: sec.chipBg, color: sec.chipColor }}
              >
                {sec.chip}
              </div>
              <h2 className="mb-3.5 font-display text-[clamp(24px,2.8vw,34px)] font-bold leading-[1.2] tracking-[-0.01em] text-navy [text-wrap:pretty]">
                {sec.title}
              </h2>
              <p className="mb-5 text-base leading-[1.65] text-slate2">
                {sec.body}
              </p>
              <div className="flex flex-col gap-2.5">
                {sec.points.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink"
                  >
                    <Check
                      color={sec.chipColor}
                      className="mt-[3px] shrink-0"
                    />
                    {pt}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-w-[300px] flex-[1_1_420px]">
              <Blob
                shape={2}
                className="h-[200px] w-[200px] opacity-[0.14]"
                style={{
                  background: sec.chipColor,
                  ...(sec.reverse
                    ? { left: -30, bottom: -30 }
                    : { right: -30, top: -30 }),
                }}
              />
              <div className="relative overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_18px_46px_rgba(18,40,75,0.12)]">
                <div className="flex items-center gap-1.5 border-b border-line bg-chrome px-3.5 py-2.5">
                  <span className="h-[9px] w-[9px] rounded-full bg-[#FF5F57]" />
                  <span className="h-[9px] w-[9px] rounded-full bg-[#FEBC2E]" />
                  <span className="h-[9px] w-[9px] rounded-full bg-[#28C840]" />
                  <span className="ml-2.5 flex-1 rounded-full border border-line-input bg-white px-3 py-1 text-[11px] text-muted">
                    {sec.url}
                  </span>
                </div>
                <div className="flex min-h-[220px] flex-col gap-2.5 bg-paper p-5">
                  <div className="font-display text-[13px] font-semibold text-navy">
                    {sec.mockTitle}
                  </div>
                  {sec.mockRows.map((mr) => (
                    <div
                      key={mr.text}
                      className="flex items-center gap-2.5 rounded-[10px] bg-white px-3.5 py-[11px] shadow-[0_3px_10px_rgba(18,40,75,0.05)]"
                    >
                      <span
                        className="h-[9px] w-[9px] shrink-0 rounded-full"
                        style={{ background: mr.dot }}
                      />
                      <span className="flex-1 text-[12.5px] text-ink">
                        {mr.text}
                      </span>
                      <span
                        className="whitespace-nowrap rounded-full px-[9px] py-[3px] text-[10.5px] font-bold"
                        style={{
                          background: KINDS[mr.kind].chipBg,
                          color: KINDS[mr.kind].chipColor,
                        }}
                      >
                        {mr.chip}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBanner
        title="See it run on your own orders."
        body="Forward three real POs from your inbox and watch them come back as validated ERP drafts. That's the demo."
      />
    </>
  );
}
