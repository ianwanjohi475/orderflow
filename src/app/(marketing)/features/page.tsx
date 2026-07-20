import type { Metadata } from "next";
import Link from "next/link";
import { Blob } from "@/components/marketing/blob";
import { CtaBanner } from "@/components/marketing/cta-banner";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Twelve capabilities, three jobs: capture every order, validate it against your ERP, deliver it clean.",
};

function FIcon({ paths, size = 22 }: { paths: string[]; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

interface FeatureCard {
  paths: string[];
  title: string;
  desc: string;
}

interface Group {
  id: string;
  title: string;
  sub: string;
  color: string;
  chipBg: string;
  bg: string;
  iconPaths: string[];
  cards: FeatureCard[];
}

const GROUPS: Group[] = [
  {
    id: "capture",
    title: "Capture",
    sub: "Take orders exactly as customers send them",
    color: "#1B4DB1",
    chipBg: "rgba(27,77,177,0.1)",
    bg: "#ffffff",
    iconPaths: ["M22 12h-6l-2 3h-4l-2-3H2", "M5 5h14l3 7v7H2v-7z"],
    cards: [
      {
        paths: ["M4 4h16v16H4z", "m4 7 8 6 8-6"],
        title: "Email inbox connector",
        desc: "Watches your existing orders@ mailbox on Gmail, Outlook, or IMAP. Reads PO details from the email body itself, not just attachments.",
      },
      {
        paths: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M8 13h8M8 17h5"],
        title: "PDF & Excel parsing",
        desc: "Scanned faxes, generated PDFs, and 40-column spreadsheets all extract to clean line items — table layout doesn’t matter.",
      },
      {
        paths: ["M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.6 8.6 0 0 1-3.7-.8L3 21l1.9-5.6a8.3 8.3 0 0 1-1-4A8.4 8.4 0 0 1 12.4 3a8.4 8.4 0 0 1 8.6 8.5z"],
        title: "WhatsApp intake",
        desc: "Field customers send a photo of a handwritten list; OCR and the alias engine turn it into a priced ERP draft.",
      },
      {
        paths: ["M12 2a9.96 9.96 0 0 1 10 10 9.96 9.96 0 0 1-10 10A9.96 9.96 0 0 1 2 12 9.96 9.96 0 0 1 12 2z", "M2 12h20", "M12 2c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10c-2.5-2.7-4-6.2-4-10s1.5-7.3 4-10z"],
        title: "Multi-language documents",
        desc: "German, Dutch, Spanish, Polish — orders extract correctly in 30+ languages, units and date formats included.",
      },
    ],
  },
  {
    id: "validate",
    title: "Validate",
    sub: "Stop bad data before it reaches your ERP",
    color: "#16A085",
    chipBg: "rgba(22,160,133,0.12)",
    bg: "#F7F9FC",
    iconPaths: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "m9 12 2 2 4-4"],
    cards: [
      {
        paths: ["M21 12a9 9 0 1 1-2.6-6.4", "M21 3v6h-6"],
        title: "Catalog sync",
        desc: "Products, units, stock, and customer accounts sync from your ERP every 15 minutes — matching always runs against reality.",
      },
      {
        paths: ["M20 7h-9", "M14 17H5", "M17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
        title: "Pricing rules engine",
        desc: "Price lists, quantity breaks, and customer-specific discounts apply automatically, so extracted prices are verified — not trusted.",
      },
      {
        paths: ["M12 2v20", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"],
        title: "Credit & stock checks",
        desc: "Over-limit customers and out-of-stock lines are flagged before posting, with backorder handling you configure once.",
      },
      {
        paths: ["M8 7h12", "M8 12h12", "M8 17h12", "M3.5 7h.01", "M3.5 12h.01", "M3.5 17h.01"],
        title: "Duplicate PO detection",
        desc: "The same PO sent twice — by email and then by phone-photo — is caught across 90 days of history before it ships twice.",
      },
    ],
  },
  {
    id: "deliver",
    title: "Deliver",
    sub: "Clean orders in your ERP, with a paper trail",
    color: "#F5731E",
    chipBg: "rgba(245,115,30,0.12)",
    bg: "#ffffff",
    iconPaths: ["M22 2 11 13", "M22 2 15 22l-4-9-9-4z"],
    cards: [
      {
        paths: ["M4 5.5C4 3.8 7.6 2.5 12 2.5s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13", "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"],
        title: "ERP draft order push",
        desc: "Validated orders post as draft sales orders in SAP, Odoo, QuickBooks, Sage, or Dynamics — with the right customer, prices, and units.",
      },
      {
        paths: ["M22 12h-6l-2 3h-4l-2-3H2", "M5 5h14l3 7v7H2v-7z"],
        title: "Exception inbox",
        desc: "The ~5% of orders that need judgment queue in one place with the original document and the exact problem highlighted.",
      },
      {
        paths: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "m9 14 2 2 4-4"],
        title: "Audit trail",
        desc: "Who approved what, what the AI changed, and what the customer originally sent — every order, exportable, forever.",
      },
      {
        paths: ["M3 20 9 8l4 8 3-5 5 9z"],
        title: "Analytics & reports",
        desc: "Auto-post rate, exception reasons, and hours saved per month — the numbers that justify the subscription, on one screen.",
      },
    ],
  },
];

const GROUP_NAV = [
  { href: "#capture", label: "Capture", dot: "#1B4DB1", text: "#1B4DB1" },
  { href: "#validate", label: "Validate", dot: "#16A085", text: "#0E7D68" },
  { href: "#deliver", label: "Deliver", dot: "#F5731E", text: "#C4560A" },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white px-6 pb-8 pt-[clamp(56px,7vw,90px)] text-center">
        <Blob shape={3} className="-top-[70px] left-[-110px] h-[280px] w-[280px] bg-teal/[0.08]" />
        <Blob shape={4} className="right-[-90px] top-[30px] h-[220px] w-[220px] bg-orange/[0.08]" />
        <div className="relative mx-auto max-w-[760px]">
          <h1 className="mb-4 font-display text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.15] tracking-[-0.02em] text-navy">
            Everything an order desk needs. Nothing it doesn&apos;t.
          </h1>
          <p className="text-lg leading-relaxed text-slate2">
            Twelve capabilities, three jobs: capture every order, validate it
            against your ERP, deliver it clean.
          </p>
        </div>
      </section>

      {/* Sticky group nav */}
      <div className="sticky top-[76px] z-[90] border-b border-line-soft bg-white/95 px-6 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-site flex-wrap justify-center gap-2.5">
          {GROUP_NAV.map((gn) => (
            <a
              key={gn.href}
              href={gn.href}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-line-input px-5 py-2 font-display text-[13.5px] font-semibold transition-all hover:bg-mist"
              style={{ color: gn.text }}
            >
              <span className="h-[9px] w-[9px] rounded-full" style={{ background: gn.dot }} />
              {gn.label}
            </a>
          ))}
        </div>
      </div>

      {/* Groups */}
      {GROUPS.map((grp) => (
        <section
          key={grp.id}
          id={grp.id}
          className="scroll-mt-[140px] px-6 py-[clamp(48px,6vw,80px)]"
          style={{ background: grp.bg }}
        >
          <div className="mx-auto max-w-site">
            <div className="mb-8 flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-[14px]"
                style={{ background: grp.chipBg, color: grp.color }}
              >
                <FIcon paths={grp.iconPaths} size={20} />
              </span>
              <div>
                <h2 className="font-display text-[clamp(22px,2.4vw,30px)] font-bold text-navy">
                  {grp.title}
                </h2>
                <div className="mt-0.5 text-[14.5px] text-muted">{grp.sub}</div>
              </div>
            </div>
            <div className="grid gap-[22px] [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
              {grp.cards.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col gap-3 rounded-2xl bg-white p-[28px_24px] shadow-card transition-all hover:-translate-y-[5px] hover:shadow-cardHover"
                  style={{ borderTop: `4px solid ${grp.color}` }}
                >
                  <span
                    className="flex h-[54px] w-[54px] items-center justify-center rounded-full border-2"
                    style={{ borderColor: grp.color, color: grp.color }}
                  >
                    <FIcon paths={card.paths} />
                  </span>
                  <h3 className="font-display text-[17px] font-bold leading-[1.3] text-navy">
                    {card.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate2">
                    {card.desc}
                  </p>
                  <Link
                    href="/product"
                    className="text-[13.5px] font-bold hover:underline"
                    style={{ color: grp.color }}
                  >
                    Learn more →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBanner
        title="Twelve features. One outcome: no retyping."
        body="Start free, connect your ERP, and let the first 50 orders prove it."
      />
    </>
  );
}
