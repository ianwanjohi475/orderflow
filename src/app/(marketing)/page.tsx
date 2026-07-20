import Link from "next/link";
import { Accordion } from "@/components/marketing/accordion";
import { Blob, Check } from "@/components/marketing/blob";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { ImageSlot } from "@/components/marketing/image-slot";

const FEATURE_CARDS = [
  {
    color: "#F5731E",
    title: "Reads any format",
    desc: "Email bodies, scanned PDFs, Excel sheets, even WhatsApp photos of a handwritten order — OrderFlow extracts every line item, quantity, and delivery date.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8M8 17h5" />
      </svg>
    ),
  },
  {
    color: "#16A085",
    title: "Validates against your ERP",
    desc: "Every SKU, price, and customer account is checked against live ERP data before posting. Bad data never reaches your system.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z" />
        <path d="m8 12 3 3 5-6" />
      </svg>
    ),
  },
  {
    color: "#1B4DB1",
    title: "Human review only for exceptions",
    desc: "Clean orders post themselves. Your team sees only the 5% that need a decision — flagged, explained, and one click from resolved.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c.8-3.5 4-6 8-6s7.2 2.5 8 6" />
      </svg>
    ),
  },
];

const ACC_ITEMS = [
  {
    title: "Live order dashboard",
    isNew: true,
    color: "#1B4DB1",
    body: "Watch every order move from received to posted in real time. Filter by customer, channel, or ERP status — and see exactly which orders need a human.",
  },
  {
    title: "SKU matching AI",
    color: "#16A085",
    body: "Customer part numbers, misspellings, and free-text descriptions get matched to your catalog automatically. It learns your corrections, so accuracy climbs every week.",
  },
  {
    title: "Multi-ERP connectors",
    color: "#F5731E",
    body: "Native connectors for SAP, Odoo, QuickBooks, Sage, and Microsoft Dynamics. Orders post with correct pricing, units, and customer accounts — no CSV exports.",
  },
  {
    title: "Exception inbox",
    color: "#1B4DB1",
    body: "When a line fails validation — unknown SKU, blocked credit, odd quantity — it lands in one queue with the original document side by side. Fix it in seconds.",
  },
];

const ERPS = [
  { name: "SAP", dot: "#1B4DB1" },
  { name: "Odoo", dot: "#16A085" },
  { name: "QuickBooks", dot: "#F5731E" },
  { name: "Sage", dot: "#16A085" },
  { name: "Microsoft Dynamics", dot: "#1B4DB1" },
];

const STEPS = [
  {
    n: "1",
    color: "#1B4DB1",
    blobBg: "rgba(27,77,177,0.1)",
    title: "An order arrives",
    desc: "A customer emails a PO, attaches a PDF, or snaps a photo on WhatsApp. OrderFlow picks it up instantly.",
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    n: "2",
    color: "#16A085",
    blobBg: "rgba(22,160,133,0.12)",
    title: "AI extracts and validates",
    desc: "Line items are read, SKUs matched to your catalog, and prices checked against the customer’s live ERP record.",
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
  {
    n: "3",
    color: "#F5731E",
    blobBg: "rgba(245,115,30,0.12)",
    title: "It lands in your ERP",
    desc: "A complete, validated sales order posts to SAP, Odoo, QuickBooks, or Sage — typically in under a minute.",
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5.5" rx="8" ry="3" />
        <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    ),
  },
];

const STATS = [
  { value: "80%", label: "less manual order entry", color: "#1B4DB1" },
  { value: "57 sec", label: "average processing time", color: "#16A085" },
  { value: "99%", label: "line-item accuracy", color: "#F5731E" },
];

const TESTIMONIALS = [
  {
    color: "#1B4DB1",
    quote:
      "We processed 1,900 orders last month and my team touched 74 of them. The other 1,826 posted to SAP on their own.",
    name: "Marta Kowalski",
    role: "Operations Manager, industrial supplies distributor",
  },
  {
    color: "#16A085",
    quote:
      "Order entry used to take two full-time people. Now it’s a 20-minute exception review each morning. Zero pricing errors since March.",
    name: "Devon Achebe",
    role: "Head of Customer Service, food wholesaler",
  },
  {
    color: "#F5731E",
    quote:
      "The WhatsApp orders were the killer feature. Our field customers send photos of handwritten lists and they show up in Odoo, matched and priced.",
    name: "Lucia Ferreira",
    role: "COO, building materials manufacturer",
  },
];

const DEMO_SHOTS = [
  { screen: "orderflow.io / dashboard", label: "Live dashboard", color: "#1B4DB1", offset: 0 },
  { screen: "orderflow.io / review", label: "Order review", color: "#16A085", offset: 28 },
  { screen: "orderflow.io / exceptions", label: "Exception inbox", color: "#F5731E", offset: 8 },
  { screen: "orderflow.io / analytics", label: "Analytics", color: "#12284B", offset: 36 },
];

function DashboardMockup() {
  const bars = [
    { h: "62%", c: "#1B4DB1" },
    { h: "88%", c: "#1B4DB1" },
    { h: "48%", c: "#16A085" },
    { h: "74%", c: "#16A085" },
    { h: "36%", c: "#F5731E" },
    { h: "58%", c: "#1B4DB1" },
    { h: "80%", c: "#16A085" },
  ];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const stats = [
    { v: "1,284", l: "Orders processed", c: "#1B4DB1" },
    { v: "99.2%", l: "Line accuracy", c: "#16A085" },
    { v: "213h", l: "Time saved / mo", c: "#F5731E" },
  ];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-pop">
      <div className="flex items-center gap-2 border-b border-line bg-chrome px-4 py-3">
        <span className="h-[11px] w-[11px] rounded-full bg-[#FF5F57]" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#FEBC2E]" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 rounded-full border border-line-input bg-white px-3.5 py-[5px] text-xs text-muted">
          app.orderflow.io/dashboard
        </span>
      </div>
      <div className="flex min-h-[320px]">
        <div className="flex w-14 flex-col items-center gap-5 bg-navy py-[18px]">
          <span className="h-[26px] w-[26px] rounded-lg bg-orange" />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FA3C4" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FA3C4" strokeWidth="2" strokeLinecap="round">
            <path d="M4 4h16v16H4z" />
            <path d="M4 9h16" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FA3C4" strokeWidth="2" strokeLinecap="round">
            <path d="M22 12h-6l-2 3h-4l-2-3H2" />
            <path d="M5 5h14l3 7v7H2v-7z" fill="none" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FA3C4" strokeWidth="2" strokeLinecap="round">
            <path d="M3 20 9 8l4 8 3-5 5 9z" />
          </svg>
        </div>
        <div className="flex-1 bg-paper p-5">
          <div className="mb-3.5 font-display text-sm font-semibold text-navy">
            Today&apos;s orders
          </div>
          <div className="mb-[18px] grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div
                key={s.l}
                className="rounded-xl bg-white p-3.5 shadow-[0_4px_12px_rgba(18,40,75,0.06)]"
                style={{ borderTop: `3px solid ${s.c}` }}
              >
                <div className="font-display text-xl font-bold" style={{ color: s.c }}>
                  {s.v}
                </div>
                <div className="text-[11px] text-muted">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white p-4 shadow-[0_4px_12px_rgba(18,40,75,0.06)]">
            <div className="mb-3 flex justify-between text-xs text-muted">
              <span className="font-bold text-navy">Orders by channel</span>
              <span>This week</span>
            </div>
            <div className="flex h-[90px] items-end gap-2.5">
              {bars.map((b, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md"
                  style={{ height: b.h, background: b.c }}
                />
              ))}
            </div>
            <div className="mt-1.5 flex gap-2.5 text-[10px] text-faint">
              {days.map((d) => (
                <span key={d} className="flex-1 text-center">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        id="top"
        className="overflow-hidden bg-gradient-to-b from-cream via-[#FDFCFA] to-white"
      >
        <div className="mx-auto flex max-w-site flex-wrap items-center gap-12 px-6 pb-[clamp(40px,6vw,80px)] pt-[clamp(48px,7vw,96px)]">
          <div className="min-w-[300px] flex-[1_1_420px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal/10 px-4 py-2 text-[13px] font-bold uppercase tracking-[0.04em] text-teal-dark">
              <span className="h-2 w-2 rounded-full bg-teal" />
              AI order entry for distributors
            </div>
            <h1 className="mb-5 font-display text-[clamp(34px,4.6vw,56px)] font-bold leading-[1.12] tracking-[-0.02em] text-navy [text-wrap:pretty]">
              Turn any purchase order into an ERP entry.{" "}
              <span className="text-brand">Automatically.</span>
            </h1>
            <p className="mb-8 max-w-[480px] text-[clamp(16px,1.4vw,19px)] leading-relaxed text-slate2 [text-wrap:pretty]">
              OrderFlow reads POs from email, PDF, Excel, and WhatsApp, then
              enters them into your ERP in under a minute — no retyping, no
              missed lines.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="rounded-full bg-brand px-8 py-[15px] font-display text-base font-semibold text-white shadow-btnLg transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-btnHoverLg"
              >
                Start free trial
              </Link>
              <a
                href="#how"
                className="rounded-full border-2 border-brand px-8 py-[13px] font-display text-base font-semibold text-brand transition-all hover:bg-brand hover:text-white"
              >
                See how it works
              </a>
            </div>
            <div className="mt-7 flex items-center gap-2.5 text-sm text-muted">
              <Check size={16} />
              No credit card. Connected to your ERP in one afternoon.
            </div>
          </div>
          <div className="relative min-h-[460px] min-w-[300px] flex-[1_1_380px]">
            <Blob
              shape={0}
              className="right-[-4%] top-[4%] w-[78%] animate-blob bg-brand"
              style={{ aspectRatio: "1" }}
            />
            <Blob
              shape={1}
              className="bottom-[6%] left-0 w-[52%] animate-blob-slow bg-teal opacity-90"
              style={{ aspectRatio: "1" }}
            />
            <Blob
              shape={2}
              className="bottom-0 right-[4%] w-[30%] animate-blob-fast bg-orange"
              style={{ aspectRatio: "1" }}
            />
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section id="product" className="px-6 py-[clamp(64px,8vw,110px)]">
        <div className="mx-auto max-w-site">
          <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col items-start gap-4 rounded-2xl bg-white p-[36px_30px] shadow-cardMd transition-all hover:-translate-y-1.5 hover:shadow-cardHoverLg"
                style={{ borderTop: `4px solid ${card.color}` }}
              >
                <span
                  className="flex h-[62px] w-[62px] items-center justify-center rounded-full border-2"
                  style={{ borderColor: card.color, color: card.color }}
                >
                  {card.icon}
                </span>
                <h3 className="font-display text-[21px] font-bold leading-[1.3] text-navy">
                  {card.title}
                </h3>
                <p className="flex-1 text-[15.5px] leading-relaxed text-slate2">
                  {card.desc}
                </p>
                <a
                  href="#features"
                  className="rounded-full px-[22px] py-2.5 font-display text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-[0.92]"
                  style={{ background: card.color }}
                >
                  Learn more
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features showcase */}
      <section
        id="features"
        className="relative overflow-hidden bg-cloud px-6 py-[clamp(64px,8vw,110px)]"
      >
        <Blob
          shape={3}
          className="-top-20 left-[-120px] h-80 w-80 bg-brand/[0.06]"
        />
        <div className="relative mx-auto max-w-site">
          <h2 className="mb-3 font-display text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.01em] text-navy [text-wrap:pretty]">
            Features that make OrderFlow different
          </h2>
          <p className="mb-12 max-w-[560px] text-[17px] leading-relaxed text-slate2">
            Built for order desks that handle hundreds of POs a week — in every
            format your customers send.
          </p>
          <div className="grid items-start gap-12 [grid-template-columns:repeat(auto-fit,minmax(340px,1fr))]">
            <Accordion items={ACC_ITEMS} defaultOpen={0} large />
            <div className="relative">
              <Blob
                shape={4}
                className="-bottom-[50px] -right-10 h-[220px] w-[220px] bg-teal/[0.14]"
              />
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Integrations strip */}
      <section
        id="integrations"
        className="border-b border-line-row bg-white px-6 py-[clamp(48px,6vw,72px)]"
      >
        <div className="mx-auto max-w-site text-center">
          <p className="mb-7 text-sm font-bold uppercase tracking-[0.1em] text-muted">
            Writes orders directly into
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {ERPS.map((erp) => (
              <Link
                key={erp.name}
                href="/integrations"
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-cloud px-[26px] py-3 font-display text-base font-semibold text-slate2 transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: erp.dot }}
                />
                {erp.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-white px-6 py-[clamp(64px,8vw,110px)]">
        <div className="mx-auto max-w-site">
          <h2 className="mb-3 text-center font-display text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.01em] text-navy">
            From inbox to ERP in three steps
          </h2>
          <p className="mx-auto mb-14 max-w-[520px] text-center text-[17px] leading-relaxed text-slate2">
            No new workflow for your customers. They keep sending orders the way
            they always have.
          </p>
          <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
            {STEPS.map((step) => (
              <div key={step.n} className="relative px-3 text-center">
                <div className="relative mx-auto mb-6 h-[120px] w-[120px]">
                  <span
                    className="absolute inset-0"
                    style={{
                      background: step.blobBg,
                      borderRadius: "54% 46% 50% 50% / 48% 54% 46% 52%",
                    }}
                  />
                  <span
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ color: step.color }}
                  >
                    {step.icon}
                  </span>
                  <span
                    className="absolute -right-1.5 -top-1.5 flex h-[34px] w-[34px] items-center justify-center rounded-full font-display text-[15px] font-bold text-white shadow-[0_6px_14px_rgba(18,40,75,0.18)]"
                    style={{ background: step.color }}
                  >
                    {step.n}
                  </span>
                </div>
                <h3 className="mb-2.5 font-display text-[19px] font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mx-auto max-w-[300px] text-[15px] leading-[1.65] text-slate2">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section
        id="proof"
        className="relative overflow-hidden bg-cloud px-6 py-[clamp(64px,8vw,110px)]"
      >
        <Blob
          shape={2}
          className="-bottom-[120px] right-[-140px] h-[380px] w-[380px] bg-orange/[0.07]"
        />
        <div className="relative mx-auto max-w-site">
          <div className="mb-3 flex flex-wrap items-baseline gap-3.5">
            <h2 className="font-display text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.01em] text-navy">
              Order desks run faster on OrderFlow
            </h2>
            <span className="rounded-full border border-dashed border-orange bg-creamdeep px-3 py-[5px] text-xs font-bold tracking-[0.05em] text-orange-dark">
              SAMPLE CONTENT — replace before launch
            </span>
          </div>
          <div className="mb-12 mt-10 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white p-[30px_24px] text-center shadow-card"
              >
                <div
                  className="font-display text-[clamp(38px,4vw,52px)] font-extrabold leading-none"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="mt-2.5 text-[15px] font-medium text-slate2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col gap-[18px] rounded-2xl bg-white p-[30px] shadow-card transition-all hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(18,40,75,0.12)]"
              >
                <svg width="28" height="22" viewBox="0 0 28 22" fill={t.color}>
                  <path
                    d="M0 22V13.2C0 5.9 4.5 1 11.6 0l1.2 3.6C8.4 4.8 6.4 7.2 6.2 10H12v12H0zm16 0V13.2C16 5.9 20.5 1 27.6 0L28 3.6c-4.4 1.2-6.4 3.6-6.6 6.4H27v12H16z"
                    transform="scale(0.78)"
                  />
                </svg>
                <p className="flex-1 text-[15.5px] leading-[1.65] text-ink">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3.5">
                  <ImageSlot
                    shape="circle"
                    placeholder="Photo"
                    className="h-[52px] w-[52px] shrink-0"
                  />
                  <div>
                    <div className="font-display text-[15px] font-semibold text-navy">
                      {t.name}
                    </div>
                    <div className="text-[13px] text-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo gallery */}
      <section id="gallery" className="bg-white px-6 py-[clamp(64px,8vw,110px)]">
        <div className="mx-auto max-w-site">
          <h2 className="mb-3 text-center font-display text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.01em] text-navy">
            One tool for the whole order desk
          </h2>
          <p className="mx-auto mb-14 max-w-[520px] text-center text-[17px] leading-relaxed text-slate2">
            Every screen your team touches, from first email to posted order.
          </p>
          <div className="grid items-start gap-7 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
            {DEMO_SHOTS.map((shot) => (
              <div
                key={shot.label}
                className="transition-transform"
                style={{ transform: `translateY(${shot.offset}px)` }}
              >
                <div className="cursor-pointer overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_12px_32px_rgba(18,40,75,0.1)] transition-all hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(18,40,75,0.16)]">
                  <div className="flex items-center gap-1.5 border-b border-line bg-chrome px-3.5 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#D8DFEA]" />
                    <span className="h-2 w-2 rounded-full bg-[#D8DFEA]" />
                    <span className="h-2 w-2 rounded-full bg-[#D8DFEA]" />
                  </div>
                  <div className="flex min-h-[170px] flex-col gap-2.5 bg-paper p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-semibold text-navy">
                        {shot.screen}
                      </span>
                      <span
                        className="h-2 w-10 rounded-full opacity-85"
                        style={{ background: shot.color }}
                      />
                    </div>
                    <div className="flex gap-2">
                      {[0.14, 0.22, 0.14].map((o, i) => (
                        <span
                          key={i}
                          className="h-[34px] flex-1 rounded-lg"
                          style={{ background: shot.color, opacity: o }}
                        />
                      ))}
                    </div>
                    <span className="h-2.5 w-[90%] rounded-full bg-line" />
                    <span className="h-2.5 w-[72%] rounded-full bg-line" />
                    <span className="h-2.5 w-[84%] rounded-full bg-line" />
                    <span
                      className="mt-auto h-6 w-[46%] rounded-full"
                      style={{ background: shot.color }}
                    />
                  </div>
                </div>
                <div className="mt-3.5 text-center font-display text-[15px] font-semibold text-navy">
                  {shot.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
