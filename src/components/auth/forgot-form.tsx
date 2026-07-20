"use client";

import Link from "next/link";
import { useState } from "react";
import { AUTH_INPUT_CLS } from "./auth-bits";

export function ForgotForm() {
  const [sent, setSent] = useState(false);

  return (
    <>
      {sent ? (
        <div className="py-3 text-center">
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
            Check your inbox
          </div>
          <div className="text-[13.5px] leading-[1.55] text-slate2">
            If that address has an account, a reset link is on its way. It
            expires in 30 minutes.
          </div>
        </div>
      ) : (
        <>
          <h1 className="mb-1 font-display text-[21px] font-bold text-navy">
            Reset your password
          </h1>
          <p className="mb-[22px] text-[13.5px] leading-normal text-muted">
            Enter your work email and we&apos;ll send a reset link.
          </p>
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input
              name="email"
              type="email"
              placeholder="Work email"
              required
              className={AUTH_INPUT_CLS}
            />
            <button
              type="submit"
              className="rounded-full bg-brand py-3.5 font-display text-[15px] font-semibold text-white shadow-btn transition-all hover:bg-brand-dark"
            >
              Send reset link
            </button>
          </form>
        </>
      )}
      <div className="mt-5 text-center">
        <Link
          href="/login"
          className="text-[13.5px] font-bold text-brand hover:text-teal"
        >
          ← Back to sign in
        </Link>
      </div>
    </>
  );
}
