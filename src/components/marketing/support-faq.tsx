"use client";

import { useMemo, useState } from "react";
import { Accordion } from "./accordion";

const FAQS = [
  {
    title: "How long does setup take?",
    body: "Most teams connect their inbox on day one and their ERP within the first week. Auto-posting typically starts in week two, once the catalog sync has run and you’ve approved a handful of orders to confirm the mapping.",
  },
  {
    title: "Does OrderFlow change anything in my ERP configuration?",
    body: "No. It uses each ERP’s standard API to create draft sales orders — the same thing a user typing would create. No custom fields, no schema changes, and read-only access until you approve the first post.",
  },
  {
    title: "What happens to orders the AI can’t read?",
    body: "They land in the Exception Inbox with the original document attached and the specific problem flagged. Nothing is silently dropped — every incoming order ends as either a posted order, a resolved exception, or an explicit rejection.",
  },
  {
    title: "Can my customers keep ordering exactly as they do now?",
    body: "Yes — that’s the point. Email, PDF, Excel, WhatsApp photos: no portal, no template, no behavior change for your customers.",
  },
  {
    title: "Who can see our order data?",
    body: "Only your team. Data is stored encrypted in EU data centers, never used to train shared models, and deletable on request. SOC 2 Type II report available under NDA.",
  },
  {
    title: "What if we cancel?",
    body: "Every order already posted lives in your ERP, so there is no lock-in and nothing to export. Your document archive is available for download for 90 days after cancellation.",
  },
];

export function SupportSearch({
  onSearch,
}: {
  onSearch?: (q: string) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <div className="flex items-center gap-2.5 rounded-full border-[1.5px] border-line-input bg-white py-1.5 pl-[22px] pr-2 shadow-[0_12px_32px_rgba(18,40,75,0.08)]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7A8AA3"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.5" y2="16.5" />
      </svg>
      <input
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch?.(e.target.value);
        }}
        placeholder="Search docs and FAQs — e.g. 'connect Odoo'"
        className="flex-1 border-none bg-transparent py-2.5 text-[15px] outline-none"
        aria-label="Search docs and FAQs"
      />
      <button
        type="button"
        onClick={() => onSearch?.(value)}
        className="rounded-full bg-brand px-6 py-[11px] font-display text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Search
      </button>
    </div>
  );
}

export function SupportFaq({ query }: { query: string }) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter(
      (f) =>
        f.title.toLowerCase().includes(q) || f.body.toLowerCase().includes(q),
    );
  }, [query]);

  if (filtered.length === 0) {
    return (
      <div className="rounded-[14px] border border-dashed border-line-strong bg-cloud px-6 py-10 text-center">
        <div className="mb-1 font-display text-[15px] font-bold text-navy">
          No results for “{query}”
        </div>
        <div className="text-sm text-slate2">
          Try a different phrase, or email{" "}
          <a
            href="mailto:help@orderflow.io"
            className="font-bold text-brand hover:text-teal"
          >
            help@orderflow.io
          </a>
          .
        </div>
      </div>
    );
  }

  return <Accordion items={filtered} />;
}

/** Search box + filtered FAQ list, wired together. */
export function SupportSearchableFaq({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  return (
    <>
      <div className="mx-auto max-w-[640px]">
        <SupportSearch onSearch={setQuery} />
      </div>
      {children}
      <section
        id="faq"
        className="scroll-mt-[90px] px-0 pb-[clamp(56px,7vw,90px)] pt-6"
      >
        <div className="mx-auto max-w-[760px]">
          <h2 className="mb-7 text-center font-display text-[clamp(22px,2.6vw,30px)] font-bold text-navy">
            Frequently asked
          </h2>
          <SupportFaq query={query} />
          <div className="mt-9 text-center text-[14.5px] text-slate2">
            Still stuck? Email{" "}
            <a
              href="mailto:help@orderflow.io"
              className="font-bold text-brand hover:text-teal"
            >
              help@orderflow.io
            </a>{" "}
            — median first reply is 47 minutes on business days.
          </div>
        </div>
      </section>
    </>
  );
}
