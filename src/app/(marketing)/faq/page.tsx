import type { Metadata } from "next";
import { Blob } from "@/components/marketing/blob";
import { SupportSearchableFaq } from "@/components/marketing/support-faq";

export const metadata: Metadata = {
  title: "Support & FAQ",
  description:
    "Setup guides, connector docs, billing answers, and frequently asked questions about OrderFlow.",
};

function CatIcon({ paths }: { paths: string[] }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const CATEGORIES = [
  {
    paths: ["M5 12h14", "M12 5v14"],
    color: "#1B4DB1",
    title: "Getting started",
    desc: "Inbox setup, first orders, and the onboarding checklist.",
    count: 12,
  },
  {
    paths: ["M9 3v6a3 3 0 0 1-6 0V3", "M6 12v9", "M18 3v4", "M15 10h6l-3 5h3l-4 6v-7h-3z"],
    color: "#16A085",
    title: "Integrations",
    desc: "Connector guides for SAP, Odoo, QuickBooks, Sage, Dynamics.",
    count: 18,
  },
  {
    paths: ["M12 2v20", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"],
    color: "#F5731E",
    title: "Billing",
    desc: "Plans, per-order pricing, invoices, and usage limits.",
    count: 8,
  },
  {
    paths: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "m9 12 2 2 4-4"],
    color: "#12284B",
    title: "Security",
    desc: "Data handling, access control, SOC 2, and GDPR.",
    count: 9,
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white px-6 pb-12 pt-[clamp(56px,7vw,90px)] text-center">
        <Blob shape={3} className="-top-20 left-[-100px] h-[280px] w-[280px] bg-teal/[0.09]" />
        <Blob shape={4} className="-bottom-[140px] right-[-110px] h-[320px] w-[320px] bg-brand/[0.06]" />
        <div className="relative mx-auto max-w-[640px]">
          <h1 className="mb-6 font-display text-[clamp(30px,3.8vw,46px)] font-bold tracking-[-0.02em] text-navy">
            How can we help?
          </h1>
        </div>
      </section>

      <div className="relative -mt-8 px-6">
        <SupportSearchableFaq>
          {/* Categories */}
          <section className="px-0 pb-6 pt-12">
            <div className="mx-auto grid max-w-[1140px] gap-5 [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.title}
                  href="#faq"
                  className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-[26px_24px] text-inherit shadow-[0_8px_24px_rgba(18,40,75,0.06)] transition-all hover:-translate-y-[5px] hover:shadow-cardHover"
                >
                  <span
                    className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-2"
                    style={{ borderColor: cat.color, color: cat.color }}
                  >
                    <CatIcon paths={cat.paths} />
                  </span>
                  <span className="font-display text-[16.5px] font-bold text-navy">
                    {cat.title}
                  </span>
                  <span className="text-[13.5px] leading-normal text-slate2">
                    {cat.desc}
                  </span>
                  <span className="text-[12.5px] text-faint">
                    {cat.count} articles
                  </span>
                </a>
              ))}
            </div>
          </section>
        </SupportSearchableFaq>
      </div>
    </>
  );
}
