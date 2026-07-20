import type { Metadata } from "next";
import { Blob, Check } from "@/components/marketing/blob";
import { ConnectorRequestForm } from "@/components/marketing/connector-request-form";
import { CtaBanner } from "@/components/marketing/cta-banner";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "OrderFlow posts orders as native draft sales orders through each ERP's own API — SAP, Odoo, QuickBooks, Sage, Dynamics 365, and more.",
};

type Status = "live" | "beta" | "soon";

const STATUS: Record<Status, { label: string; chipBg: string; chipColor: string }> = {
  live: { label: "Live", chipBg: "rgba(22,160,133,0.12)", chipColor: "#0E7D68" },
  beta: { label: "Beta", chipBg: "rgba(245,166,35,0.15)", chipColor: "#B07607" },
  soon: { label: "Coming soon", chipBg: "rgba(122,138,163,0.14)", chipColor: "#52627C" },
};

const INTEGRATIONS: Array<{
  logo: string;
  logoBg: string;
  logoColor: string;
  name: string;
  desc: string;
  status: Status;
}> = [
  { logo: "SAP", logoBg: "rgba(27,77,177,0.1)", logoColor: "#1B4DB1", name: "SAP Business One", desc: "Draft sales orders via Service Layer, with price list, UoM, and warehouse mapping.", status: "live" },
  { logo: "Od", logoBg: "rgba(22,160,133,0.12)", logoColor: "#0E7D68", name: "Odoo", desc: "Native module for v15–v18, on-premise or Odoo.sh. Posts quotations or confirmed orders.", status: "live" },
  { logo: "QB", logoBg: "rgba(22,160,133,0.12)", logoColor: "#0E7D68", name: "QuickBooks Online", desc: "Sales orders or estimates through the official API, with customer and item sync.", status: "live" },
  { logo: "QB", logoBg: "rgba(122,138,163,0.14)", logoColor: "#52627C", name: "QuickBooks Desktop", desc: "Via Web Connector for Enterprise and Premier, including multi-company files.", status: "beta" },
  { logo: "Sg", logoBg: "rgba(22,160,133,0.12)", logoColor: "#0E7D68", name: "Sage 100 / X3", desc: "Draft order push with customer alias matching and per-site stock validation.", status: "live" },
  { logo: "D365", logoBg: "rgba(27,77,177,0.1)", logoColor: "#1B4DB1", name: "Microsoft Dynamics 365", desc: "Business Central and F&O, using native OData APIs and Azure AD auth.", status: "live" },
  { logo: "Zh", logoBg: "rgba(245,115,30,0.12)", logoColor: "#C4560A", name: "Zoho Inventory", desc: "Sales order push with composite item support and multi-warehouse routing.", status: "soon" },
  { logo: "API", logoBg: "rgba(18,40,75,0.08)", logoColor: "#12284B", name: "Custom API / CSV", desc: "REST webhooks with signed payloads, or validated CSV drops to SFTP for legacy systems.", status: "live" },
];

export default function IntegrationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white px-6 pb-10 pt-[clamp(56px,7vw,90px)] text-center">
        <Blob shape={3} className="-bottom-[120px] left-[-100px] h-[300px] w-[300px] bg-brand/[0.06]" />
        <Blob shape={4} className="-top-[60px] right-[-80px] h-[240px] w-[240px] bg-teal/[0.09]" />
        <div className="relative mx-auto max-w-[720px]">
          <h1 className="mb-4 font-display text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.15] tracking-[-0.02em] text-navy">
            Works with the ERP you already run.
          </h1>
          <p className="text-lg leading-relaxed text-slate2">
            OrderFlow never asks you to migrate. Orders post as native draft
            sales orders through each system&apos;s own API.
          </p>
        </div>
      </section>

      {/* Integration cards */}
      <section className="px-6 pb-[clamp(56px,7vw,90px)] pt-6">
        <div className="mx-auto grid max-w-site gap-[22px] [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
          {INTEGRATIONS.map((ig) => {
            const st = STATUS[ig.status];
            return (
              <div
                key={ig.name}
                className="flex flex-col gap-3.5 rounded-2xl border border-line bg-white p-[26px_24px] shadow-card transition-all hover:-translate-y-[5px] hover:border-line-strong hover:shadow-cardHover"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl font-display text-base font-extrabold tracking-[-0.02em]"
                    style={{ background: ig.logoBg, color: ig.logoColor }}
                  >
                    {ig.logo}
                  </span>
                  <div className="flex-1 font-display text-base font-bold text-navy">
                    {ig.name}
                  </div>
                  <span
                    className="rounded-full px-[11px] py-1 text-[11px] font-bold tracking-[0.04em]"
                    style={{ background: st.chipBg, color: st.chipColor }}
                  >
                    {st.label}
                  </span>
                </div>
                <p className="text-sm leading-[1.55] text-slate2">{ig.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Request an ERP */}
      <section className="px-6 pb-[clamp(56px,7vw,90px)]">
        <div className="relative mx-auto max-w-[920px] overflow-hidden rounded-[20px] bg-cloud p-[clamp(32px,4vw,52px)]">
          <Blob shape={2} className="-right-[70px] -top-[70px] h-[220px] w-[220px] bg-orange/10" />
          <div className="relative flex flex-wrap gap-10">
            <div className="min-w-[260px] flex-[1_1_300px]">
              <h2 className="mb-3 font-display text-[clamp(22px,2.6vw,30px)] font-bold leading-[1.2] text-navy">
                Don&apos;t see your ERP?
              </h2>
              <p className="mb-4 text-[15px] leading-[1.65] text-slate2">
                Tell us what you run. Most new connectors ship within 6–8 weeks,
                and Enterprise plans include a dedicated build for anything with
                an API — or even CSV drop folders.
              </p>
              <div className="flex items-center gap-2.5 text-sm text-ink">
                <Check />
                14 connectors requested → built in the last year
              </div>
            </div>
            <div className="min-w-[280px] flex-[1_1_340px]">
              <ConnectorRequestForm />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Your ERP stays. The retyping goes."
        body="Connect in an afternoon — read-only until you approve the first order."
      />
    </>
  );
}
