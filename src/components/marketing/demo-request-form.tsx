"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { submitDemoRequest } from "@/lib/actions/marketing";

const INPUT_CLS =
  "w-full rounded-[10px] border-[1.5px] border-line-input px-[15px] py-[13px] text-sm outline-none transition-colors focus:border-brand";

export function DemoRequestForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="rounded-[18px] border border-line bg-white p-[34px] shadow-pop">
      {sent ? (
        <div className="px-2 py-8 text-center">
          <div className="relative mx-auto mb-[18px] h-[88px] w-[88px]">
            <span
              className="absolute inset-0 bg-teal/15"
              style={{ borderRadius: "54% 46% 50% 50% / 48% 54% 46% 52%" }}
            />
            <svg
              className="absolute inset-[26px]"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16A085"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h2 className="mb-2 font-display text-[21px] font-bold text-navy">
            Demo requested
          </h2>
          <p className="mb-[22px] text-[14.5px] leading-relaxed text-slate2">
            You&apos;ll get a calendar link within one business day. Have three
            real POs ready — messy ones are the best demos.
          </p>
          <Link href="/pricing" className="text-[14.5px] font-bold text-brand hover:text-teal">
            Look at pricing while you wait →
          </Link>
        </div>
      ) : (
        <>
          <h2 className="mb-5 font-display text-xl font-bold text-navy">
            Book your demo
          </h2>
          <form
            className="flex flex-col gap-[13px]"
            action={(data) => {
              setError(null);
              startTransition(async () => {
                const res = await submitDemoRequest(data);
                if (res.ok) setSent(true);
                else setError(res.error ?? "Something went wrong.");
              });
            }}
          >
            <div className="grid grid-cols-1 gap-[13px] sm:grid-cols-2">
              <input name="fullName" placeholder="Full name" required className={INPUT_CLS} />
              <input name="company" placeholder="Company" required className={INPUT_CLS} />
            </div>
            <input
              name="email"
              type="email"
              placeholder="Work email"
              required
              className={INPUT_CLS}
            />
            <div className="grid grid-cols-1 gap-[13px] sm:grid-cols-2">
              <select
                name="erp"
                defaultValue=""
                className="w-full rounded-[10px] border-[1.5px] border-line-input bg-white px-3 py-[13px] text-sm text-ink outline-none transition-colors focus:border-brand"
              >
                <option value="">Which ERP?</option>
                <option>SAP Business One</option>
                <option>Odoo</option>
                <option>QuickBooks</option>
                <option>Sage</option>
                <option>Dynamics 365</option>
                <option>Other / none</option>
              </select>
              <select
                name="ordersPerMonth"
                defaultValue=""
                className="w-full rounded-[10px] border-[1.5px] border-line-input bg-white px-3 py-[13px] text-sm text-ink outline-none transition-colors focus:border-brand"
              >
                <option value="">Orders per month?</option>
                <option>Under 300</option>
                <option>300 – 2,000</option>
                <option>2,000 – 10,000</option>
                <option>10,000+</option>
              </select>
            </div>
            <textarea
              name="message"
              placeholder="What does order entry look like for you today?"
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
              className="mt-1 rounded-full bg-brand py-[15px] font-display text-[15.5px] font-semibold text-white shadow-btnLg transition-all hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Sending…" : "Book my demo"}
            </button>
            <div className="text-center text-xs text-faint">
              We reply within one business day. No mailing lists.
            </div>
          </form>
        </>
      )}
    </div>
  );
}
