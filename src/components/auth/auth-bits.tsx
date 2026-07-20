"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export const AUTH_INPUT_CLS =
  "w-full rounded-[10px] border-[1.5px] border-line-input px-[15px] py-[13px] text-sm outline-none transition-colors focus:border-brand";

export function AuthError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-[10px] border border-danger/25 bg-danger/[0.07] px-[13px] py-2.5 text-[13px] text-[#C43A3A]"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="mt-px shrink-0"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
      {message}
    </div>
  );
}

export function SsoButtons({ googleEnabled }: { googleEnabled: boolean }) {
  const [note, setNote] = useState<string | null>(null);
  const disabledNote =
    "Not configured in this environment — add OAuth credentials to .env to enable.";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (googleEnabled) {
            void signIn("google", { callbackUrl: "/app/dashboard" });
          } else {
            setNote(disabledNote);
          }
        }}
        className="flex w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-line-input bg-white py-3 text-sm font-semibold text-ink transition-all hover:border-brand hover:bg-cloud"
      >
        <span
          className="h-4 w-4 rounded-[3px]"
          style={{
            background:
              "conic-gradient(#EA4335 0 25%, #FBBC05 25% 50%, #34A853 50% 75%, #4285F4 75% 100%)",
          }}
        />
        Continue with Google
      </button>
      <button
        type="button"
        onClick={() => setNote(disabledNote)}
        className="flex w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-line-input bg-white py-3 text-sm font-semibold text-ink transition-all hover:border-brand hover:bg-cloud"
      >
        <span className="inline-grid grid-cols-[7px_7px] gap-0.5">
          <span className="h-[7px] w-[7px] bg-[#F25022]" />
          <span className="h-[7px] w-[7px] bg-[#7FBA00]" />
          <span className="h-[7px] w-[7px] bg-[#00A4EF]" />
          <span className="h-[7px] w-[7px] bg-[#FFB900]" />
        </span>
        Continue with Microsoft
      </button>
      {note && <div className="text-xs text-muted">{note}</div>}
      <div className="my-1.5 flex items-center gap-3">
        <span className="h-px flex-1 bg-line-soft" />
        <span className="text-xs text-faint">or with email</span>
        <span className="h-px flex-1 bg-line-soft" />
      </div>
    </>
  );
}
