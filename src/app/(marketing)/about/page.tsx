import type { Metadata } from "next";
import { Blob } from "@/components/marketing/blob";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { ImageSlot } from "@/components/marketing/image-slot";

export const metadata: Metadata = {
  title: "About",
  description:
    "We kill manual order entry. OrderFlow exists to end the millions of hours a week spent copying purchase order data that already exists.",
};

const TEAM = [
  {
    name: "Elena Ruiz",
    role: "Co-founder & CEO",
    roleColor: "#1B4DB1",
    blob: "#1B4DB1",
    bio: "Ran operations at a 400-person plumbing distributor. Typed her ten-thousandth PO into SAP and decided it would be the last.",
  },
  {
    name: "Tomás Almeida",
    role: "Co-founder & CTO",
    roleColor: "#0E7D68",
    blob: "#16A085",
    bio: "Built document-AI systems for invoice processing. Believes the boring extraction problems are the ones worth solving perfectly.",
  },
  {
    name: "Priya Nair",
    role: "Head of Connectors",
    roleColor: "#C4560A",
    blob: "#F5731E",
    bio: "Fifteen years of ERP consulting across SAP and Dynamics. Knows exactly where draft orders go to die, and how to keep them alive.",
  },
];

const VALUES = [
  {
    color: "#1B4DB1",
    title: "The ERP is the truth",
    body: "We never keep a second copy of your business. Prices, stock, and customers live in your ERP; OrderFlow reads them fresh and writes back through the front door.",
  },
  {
    color: "#16A085",
    title: "Humans on exceptions only",
    body: "Automation that needs babysitting is just slower manual work. If an order is clean, no person should ever see it — and if it isn’t, the person should see exactly why.",
  },
  {
    color: "#F5731E",
    title: "Boring reliability",
    body: "An order desk runs at 7am on invoicing day. We measure ourselves on the weeks nobody notices us: no missed orders, no surprise changes, no downtime.",
  },
];

const TIMELINE = [
  { year: "2023", text: "First prototype reads 200 real POs for a Duisburg industrial distributor at 91% line accuracy.", dot: "#16A085", ring: "#16A085", yearColor: "#12284B", isFuture: false },
  { year: "2024", text: "SAP Business One and Odoo connectors ship. First million order lines processed.", dot: "#16A085", ring: "#16A085", yearColor: "#12284B", isFuture: false },
  { year: "2025", text: "WhatsApp intake, pricing rules engine, and the Exception Inbox launch. SOC 2 Type II achieved.", dot: "#16A085", ring: "#16A085", yearColor: "#12284B", isFuture: false },
  { year: "2026", text: "Dynamics 365 and Sage X3 go live. Auto-post rate across all customers passes 94%.", dot: "#1B4DB1", ring: "rgba(27,77,177,0.25)", yearColor: "#1B4DB1", isFuture: false },
  { year: "2027", text: "EDI intake, supplier-side confirmations, and forecast signals from order history.", dot: "#ffffff", ring: "#C6CFDD", yearColor: "#7A8AA3", isFuture: true },
];

const PRESS = ["Logistics Weekly", "ERP Today", "Distribution Journal", "SaaS Insider"];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white px-6 pb-[clamp(48px,6vw,72px)] pt-[clamp(56px,7vw,90px)]">
        <Blob shape={3} className="-top-[60px] right-[-110px] h-[300px] w-[300px] bg-teal/[0.09]" />
        <div className="relative mx-auto max-w-[820px]">
          <div className="mb-5 inline-flex rounded-full bg-orange/10 px-4 py-[7px] text-xs font-bold uppercase tracking-[0.05em] text-orange-dark">
            Our mission
          </div>
          <h1 className="mb-[18px] font-display text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.15] tracking-[-0.02em] text-navy [text-wrap:pretty]">
            We kill manual order entry.
          </h1>
          <p className="max-w-[640px] text-lg leading-[1.65] text-slate2">
            Somewhere right now, a skilled person is retyping a PDF into SAP,
            line by line. Multiply that by every distributor on earth and
            it&apos;s millions of hours a week spent copying data that already
            exists. We started OrderFlow to end exactly that — nothing more,
            nothing less.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-[clamp(48px,6vw,80px)]">
        <div className="mx-auto max-w-site">
          <h2 className="mb-2 text-center font-display text-[clamp(24px,2.8vw,34px)] font-bold text-navy">
            The people behind it
          </h2>
          <p className="mx-auto mb-10 max-w-[480px] text-center text-[15.5px] text-muted">
            Sample team — replace with your real founders and photos before
            launch.
          </p>
          <div className="mx-auto grid max-w-[980px] gap-6 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
            {TEAM.map((tm) => (
              <div
                key={tm.name}
                className="rounded-2xl border border-line bg-white p-[28px_24px] text-center shadow-card transition-all hover:-translate-y-[5px] hover:shadow-cardHover"
              >
                <div className="relative mx-auto mb-4 h-[108px] w-[108px]">
                  <span
                    className="absolute -inset-2 opacity-[0.16]"
                    style={{
                      background: tm.blob,
                      borderRadius: "54% 46% 50% 50% / 48% 54% 46% 52%",
                    }}
                  />
                  <ImageSlot
                    shape="circle"
                    placeholder="Photo"
                    className="absolute inset-0"
                  />
                </div>
                <div className="font-display text-[17px] font-bold text-navy">
                  {tm.name}
                </div>
                <div
                  className="mb-2.5 mt-[3px] text-[13.5px] font-bold"
                  style={{ color: tm.roleColor }}
                >
                  {tm.role}
                </div>
                <p className="text-[13.5px] leading-relaxed text-slate2">
                  {tm.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cloud px-6 py-[clamp(48px,6vw,80px)]">
        <div className="mx-auto max-w-site">
          <h2 className="mb-10 text-center font-display text-[clamp(24px,2.8vw,34px)] font-bold text-navy">
            What we optimize for
          </h2>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            {VALUES.map((vl) => (
              <div
                key={vl.title}
                className="rounded-2xl bg-white p-[30px_26px] shadow-[0_8px_24px_rgba(18,40,75,0.06)]"
                style={{ borderTop: `4px solid ${vl.color}` }}
              >
                <div className="mb-2.5 font-display text-lg font-bold text-navy">
                  {vl.title}
                </div>
                <p className="text-[14.5px] leading-[1.65] text-slate2">
                  {vl.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 py-[clamp(48px,6vw,80px)]">
        <div className="mx-auto max-w-[920px]">
          <h2 className="mb-10 text-center font-display text-[clamp(24px,2.8vw,34px)] font-bold text-navy">
            Where we&apos;ve been, where we&apos;re going
          </h2>
          <div className="flex flex-col">
            {TIMELINE.map((tl, i) => (
              <div key={tl.year} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <span
                    className="box-border h-4 w-4 shrink-0 rounded-full"
                    style={{ background: tl.dot, border: `3px solid ${tl.ring}` }}
                  />
                  {i < TIMELINE.length - 1 && (
                    <span className="min-h-[34px] w-[2.5px] flex-1 bg-line-input" />
                  )}
                </div>
                <div className="pb-[26px]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="font-display text-sm font-bold"
                      style={{ color: tl.yearColor }}
                    >
                      {tl.year}
                    </span>
                    {tl.isFuture && (
                      <span className="rounded-full bg-brand/[0.08] px-[9px] py-[3px] text-[10.5px] font-bold tracking-[0.05em] text-brand">
                        ROADMAP
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[15px] leading-[1.55] text-ink">
                    {tl.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="px-6 pb-[clamp(48px,6vw,80px)] text-center">
        <p className="mb-6 text-[13px] font-bold uppercase tracking-[0.1em] text-faint">
          As seen in — placeholder logos
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          {PRESS.map((pr) => (
            <span
              key={pr}
              className="rounded-full border border-dashed border-line-strong bg-cloud px-[26px] py-[11px] font-display text-sm font-semibold text-faint"
            >
              {pr}
            </span>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Help us kill manual order entry."
        body="Start with your own inbox — the first 50 orders are free."
      />
    </>
  );
}
