import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/marketing/accordion";
import { Blob, Check } from "@/components/marketing/blob";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { PricingEstimator } from "@/components/marketing/pricing-estimator";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Pay only for orders processed. No seats, no modules, no setup fee — every plan includes all connectors, the exception inbox, and unlimited users.",
};

interface Tier {
  name: string;
  tagline: string;
  price: string;
  priceUnit: string;
  volume: string;
  popular: boolean;
  priceColor: string;
  ctaStyle: string;
  cta: string;
  features: string[];
}

const TIERS: Tier[] = [
  {
    name: "Starter",
    tagline: "For teams testing the waters",
    price: "€0.79",
    priceUnit: "per order",
    volume: "Up to 300 orders / month · no base fee",
    popular: false,
    priceColor: "#12284B",
    ctaStyle: "border-2 border-brand bg-white text-brand",
    cta: "Start free trial",
    features: ["Email + PDF + Excel intake", "1 ERP connector", "Exception inbox", "Unlimited users", "Email support"],
  },
  {
    name: "Growth",
    tagline: "For busy order desks",
    price: "€0.49",
    priceUnit: "per order + €99/mo",
    volume: "Up to 2,000 orders / month",
    popular: true,
    priceColor: "#1B4DB1",
    ctaStyle: "border-2 border-brand bg-brand text-white",
    cta: "Start free trial",
    features: ["Everything in Starter", "WhatsApp intake", "Up to 3 ERP connectors", "Pricing rules engine", "Duplicate PO detection", "Priority chat support"],
  },
  {
    name: "Enterprise",
    tagline: "For multi-site operations",
    price: "Custom",
    priceUnit: "volume pricing",
    volume: "2,000+ orders / month",
    popular: false,
    priceColor: "#12284B",
    ctaStyle: "border-2 border-navy bg-navy text-white",
    cta: "Talk to sales",
    features: ["Everything in Growth", "Dedicated custom connectors", "SSO / SAML + audit log export", "99.9% uptime SLA", "Named success manager"],
  },
];

const COMPARE_ROWS = [
  { label: "Orders included / month", starter: "300", growth: "2,000", enterprise: "Custom" },
  { label: "Email, PDF & Excel intake", starter: "✓", growth: "✓", enterprise: "✓" },
  { label: "WhatsApp intake", starter: "—", growth: "✓", enterprise: "✓" },
  { label: "ERP connectors", starter: "1", growth: "3", enterprise: "Unlimited + custom" },
  { label: "Pricing rules engine", starter: "—", growth: "✓", enterprise: "✓" },
  { label: "Duplicate PO detection", starter: "—", growth: "✓", enterprise: "✓" },
  { label: "SSO / SAML", starter: "—", growth: "—", enterprise: "✓" },
  { label: "Uptime SLA", starter: "—", growth: "—", enterprise: "99.9%" },
  { label: "Support", starter: "Email", growth: "Priority chat", enterprise: "Named manager" },
];

const BILLING_FAQS = [
  {
    title: "What counts as one processed order?",
    body: "One incoming purchase order document that OrderFlow extracts and posts (or routes to review). Re-processing after your own edits is free; a 40-line PO counts the same as a 2-line one.",
  },
  {
    title: "What happens if I go over my plan volume?",
    body: "Orders keep flowing — nothing is blocked. Overage is billed at the same per-order rate as your plan, and we suggest an upgrade when overage would cost more than the next tier.",
  },
  {
    title: "How does the free trial work?",
    body: "Your first 50 orders are free on any plan, with full functionality and all connectors. No credit card until you decide to keep posting.",
  },
  {
    title: "Can I cancel anytime?",
    body: "Yes — plans are month to month. When you cancel, every order already posted stays in your ERP; there is nothing to migrate out.",
  },
  {
    title: "Where is my order data stored?",
    body: "EU data centers (Frankfurt), encrypted at rest and in transit. Original documents are retained 24 months for audit, or less if you configure a shorter window. SOC 2 Type II report available on request.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white px-6 pb-10 pt-[clamp(56px,7vw,90px)] text-center">
        <Blob shape={3} className="-top-[60px] left-[-120px] h-[300px] w-[300px] bg-brand/[0.06]" />
        <Blob shape={4} className="-bottom-[140px] right-[-100px] h-[320px] w-[320px] bg-teal/[0.08]" />
        <div className="relative mx-auto max-w-[760px]">
          <h1 className="mb-4 font-display text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.15] tracking-[-0.02em] text-navy">
            Pay only for orders processed.
          </h1>
          <p className="text-lg leading-relaxed text-slate2">
            No seats, no modules, no setup fee. Every plan includes all
            connectors, the exception inbox, and unlimited users.
          </p>
        </div>
      </section>

      {/* Cost estimator */}
      <section className="px-6 pb-14 pt-6">
        <PricingEstimator />
      </section>

      {/* Tiers */}
      <section className="px-6 pb-[clamp(56px,7vw,90px)]">
        <div className="mx-auto grid max-w-site items-stretch gap-6 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-2xl bg-white p-[34px_30px] transition-all hover:-translate-y-1.5 hover:shadow-cardHoverLg ${
                t.popular
                  ? "border-2 border-orange shadow-orangePop"
                  : "border border-line shadow-card"
              }`}
            >
              {t.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-orange px-[18px] py-1.5 font-display text-xs font-bold tracking-[0.05em] text-white shadow-orangeBadge">
                  MOST POPULAR
                </span>
              )}
              <div className="font-display text-[19px] font-bold text-navy">
                {t.name}
              </div>
              <div className="mb-[18px] mt-1 text-[13.5px] text-muted">
                {t.tagline}
              </div>
              <div className="mb-1 flex items-baseline gap-1.5">
                <span
                  className="font-display text-[40px] font-extrabold"
                  style={{ color: t.priceColor }}
                >
                  {t.price}
                </span>
                <span className="text-sm text-muted">{t.priceUnit}</span>
              </div>
              <div className="mb-[22px] text-[13px] text-muted">{t.volume}</div>
              <div className="mb-[26px] flex flex-1 flex-col gap-2.5">
                {t.features.map((ft) => (
                  <div
                    key={ft}
                    className="flex items-start gap-[9px] text-sm leading-[1.45] text-ink"
                  >
                    <Check className="mt-[3px] shrink-0" />
                    {ft}
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className={`rounded-full py-[13px] text-center font-display text-[15px] font-semibold transition-all hover:-translate-y-0.5 hover:brightness-95 ${t.ctaStyle}`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Compare plans */}
      <section className="px-6 pb-[clamp(56px,7vw,90px)]">
        <div className="mx-auto max-w-[980px]">
          <h2 className="mb-7 text-center font-display text-[clamp(24px,2.6vw,32px)] font-bold text-navy">
            Compare plans
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(18,40,75,0.06)]">
            <div className="min-w-[640px]">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr] bg-cloud px-[22px] py-3.5 font-display text-[13.5px] font-semibold text-navy">
                <span />
                <span className="text-center">Starter</span>
                <span className="text-center text-orange">Growth</span>
                <span className="text-center">Enterprise</span>
              </div>
              {COMPARE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center border-t border-line-row px-[22px] py-[13px] text-sm"
                >
                  <span className="text-ink">{row.label}</span>
                  <span className="text-center text-slate2">{row.starter}</span>
                  <span className="text-center font-semibold text-slate2">
                    {row.growth}
                  </span>
                  <span className="text-center text-slate2">
                    {row.enterprise}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Billing FAQ */}
      <section className="px-6 pb-[clamp(56px,7vw,90px)]">
        <div className="mx-auto max-w-[760px]">
          <h2 className="mb-7 text-center font-display text-[clamp(24px,2.6vw,32px)] font-bold text-navy">
            Billing questions, answered
          </h2>
          <Accordion items={BILLING_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Your first 50 orders are on us."
        body="Start on Starter, upgrade when volume grows. Cancel any month — your ERP keeps everything."
      />
    </>
  );
}
