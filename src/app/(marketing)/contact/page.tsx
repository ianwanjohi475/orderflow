import type { Metadata } from "next";
import { Blob } from "@/components/marketing/blob";
import { DemoRequestForm } from "@/components/marketing/demo-request-form";

export const metadata: Metadata = {
  title: "Book a demo",
  description:
    "A 30-minute call: you bring three real POs, we run them live against a sandbox of your ERP. No slides.",
};

function TrustIcon({ paths }: { paths: string[] }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const TRUST_POINTS = [
  {
    paths: ["M12 2v10l4 2", "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"],
    bg: "rgba(27,77,177,0.1)",
    color: "#1B4DB1",
    title: "Live in under two weeks",
    sub: "Inbox connected day one, ERP connected week one, auto-posting by week two.",
  },
  {
    paths: ["M4 5.5C4 3.8 7.6 2.5 12 2.5s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13", "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"],
    bg: "rgba(22,160,133,0.12)",
    color: "#0E7D68",
    title: "No ERP migration, ever",
    sub: "Read-only until you approve the first order. Your ERP stays the single source of truth.",
  },
  {
    paths: ["M20 7h-9", "M14 17H5", "M17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
    bg: "rgba(245,115,30,0.12)",
    color: "#C4560A",
    title: "Pay per order processed",
    sub: "No seats, no modules. If order volume drops, so does your bill.",
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white to-55% px-6 py-[clamp(56px,7vw,90px)]">
      <Blob shape={3} className="-bottom-[100px] left-[-130px] h-[340px] w-[340px] bg-brand/[0.06]" />
      <Blob shape={4} className="-top-[70px] right-[-90px] h-[260px] w-[260px] bg-teal/[0.09]" />
      <div className="relative mx-auto flex max-w-[1140px] flex-wrap gap-14">
        {/* Left: copy */}
        <div className="min-w-[300px] flex-[1_1_380px]">
          <h1 className="mb-4 font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em] text-navy [text-wrap:pretty]">
            See your own orders process themselves.
          </h1>
          <p className="mb-[30px] text-[17px] leading-[1.65] text-slate2">
            A 30-minute call: you bring three real POs, we run them live
            against a sandbox of your ERP. No slides.
          </p>
          <div className="mb-[34px] flex flex-col gap-4">
            {TRUST_POINTS.map((tp) => (
              <div key={tp.title} className="flex items-start gap-3.5">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ background: tp.bg, color: tp.color }}
                >
                  <TrustIcon paths={tp.paths} />
                </span>
                <div>
                  <div className="font-display text-[15px] font-semibold text-navy">
                    {tp.title}
                  </div>
                  <div className="mt-0.5 text-[13.5px] leading-normal text-slate2">
                    {tp.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-9 gap-y-3.5 rounded-[14px] border border-line bg-white px-[22px] py-[18px] text-sm">
            <span>
              <span className="text-muted">Sales</span> ·{" "}
              <a href="mailto:sales@orderflow.io" className="font-semibold text-brand hover:text-teal">
                sales@orderflow.io
              </a>
            </span>
            <span>
              <span className="text-muted">Support</span> ·{" "}
              <a href="mailto:help@orderflow.io" className="font-semibold text-brand hover:text-teal">
                help@orderflow.io
              </a>
            </span>
            <span>
              <span className="text-muted">Phone</span> ·{" "}
              <b className="text-navy">+49 30 1234 5678</b>
            </span>
          </div>
        </div>
        {/* Right: form */}
        <div className="min-w-[300px] flex-[1_1_400px]">
          <DemoRequestForm />
        </div>
      </div>
    </section>
  );
}
