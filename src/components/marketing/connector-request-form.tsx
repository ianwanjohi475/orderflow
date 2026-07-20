"use client";

import { useState, useTransition } from "react";
import { submitConnectorRequest } from "@/lib/actions/marketing";

const INPUT_CLS =
  "w-full rounded-[10px] border-[1.5px] border-line-input px-3.5 py-3 text-sm outline-none transition-colors focus:border-brand";

export function ConnectorRequestForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (sent) {
    return (
      <div className="flex min-h-[280px] flex-col justify-center rounded-2xl bg-white p-[26px] text-center shadow-[0_12px_32px_rgba(18,40,75,0.08)]">
        <div className="relative mx-auto mb-4 h-[72px] w-[72px]">
          <span
            className="absolute inset-0 bg-teal/15"
            style={{ borderRadius: "54% 46% 50% 50% / 48% 54% 46% 52%" }}
          />
          <svg
            className="absolute inset-[22px]"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#16A085"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <div className="mb-1.5 font-display text-[17px] font-bold text-navy">
          Request received
        </div>
        <div className="text-sm leading-normal text-slate2">
          Our integrations team replies within one business day with a timeline.
        </div>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-3 rounded-2xl bg-white p-[26px] shadow-[0_12px_32px_rgba(18,40,75,0.08)]"
      action={(data) => {
        setError(null);
        startTransition(async () => {
          const res = await submitConnectorRequest(data);
          if (res.ok) setSent(true);
          else setError(res.error ?? "Something went wrong.");
        });
      }}
    >
      <input name="name" placeholder="Your name" required className={INPUT_CLS} />
      <input
        name="email"
        type="email"
        placeholder="Work email"
        required
        className={INPUT_CLS}
      />
      <input
        name="erp"
        placeholder="ERP name & version"
        required
        className={INPUT_CLS}
      />
      <textarea
        name="details"
        placeholder="Anything we should know (order volume, hosting, API access)…"
        rows={3}
        className={`${INPUT_CLS} resize-y`}
      />
      {error && (
        <p role="alert" className="text-[13px] font-semibold text-danger">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand py-[13px] font-display text-[15px] font-semibold text-white shadow-btn transition-all hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending…" : "Request this connector"}
      </button>
    </form>
  );
}
