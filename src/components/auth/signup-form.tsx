"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { signUp } from "@/lib/actions/auth";
import { AUTH_INPUT_CLS, AuthError, SsoButtons } from "./auth-bits";

export function SignupForm({ googleEnabled }: { googleEnabled: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const res = await signUp(form);
    if (!res.ok) {
      setError(res.error ?? "Something went wrong.");
      setPending(false);
      return;
    }
    // Account created — sign straight in and land on the dashboard.
    const login = await signIn("credentials", {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      redirect: false,
    });
    if (login?.ok) {
      router.push("/app/dashboard");
      router.refresh();
    } else {
      router.push("/login");
    }
  }

  return (
    <>
      <h1 className="mb-1 font-display text-[21px] font-bold text-navy">
        Create your account
      </h1>
      <p className="mb-[22px] text-[13.5px] text-muted">
        First 50 orders free. No credit card.
      </p>
      <div className="flex flex-col gap-3">
        <SsoButtons googleEnabled={googleEnabled} />
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <input name="name" placeholder="Full name" required className={AUTH_INPUT_CLS} />
          <input
            name="email"
            type="email"
            placeholder="Work email"
            required
            className={AUTH_INPUT_CLS}
          />
          <input name="company" placeholder="Company" className={AUTH_INPUT_CLS} />
          <input
            name="password"
            type="password"
            placeholder="Password (8+ characters)"
            required
            minLength={8}
            className={AUTH_INPUT_CLS}
          />
          {error && <AuthError message={error} />}
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-brand py-3.5 font-display text-[15px] font-semibold text-white shadow-btn transition-all hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Creating account…" : "Create account"}
          </button>
          <div className="text-center text-[11.5px] leading-normal text-faint">
            By continuing you agree to the{" "}
            <Link href="/terms" className="text-brand hover:text-teal">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-brand hover:text-teal">
              Privacy Policy
            </Link>
            .
          </div>
        </form>
      </div>
      <div className="mt-5 text-center text-[13.5px] text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand hover:text-teal">
          Sign in
        </Link>
      </div>
    </>
  );
}
