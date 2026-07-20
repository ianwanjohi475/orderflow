"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { AUTH_INPUT_CLS, AuthError, SsoButtons } from "./auth-bits";

export function LoginForm({ googleEnabled }: { googleEnabled: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/app/dashboard";
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setPending(true);
    setError(false);
    const form = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      redirect: false,
    });
    if (res?.ok) {
      router.push(callbackUrl);
      router.refresh();
    } else {
      setError(true);
      setPending(false);
    }
  }

  return (
    <>
      <h1 className="mb-1 font-display text-[21px] font-bold text-navy">
        Welcome back
      </h1>
      <p className="mb-[22px] text-[13.5px] text-muted">
        Sign in to your order desk.
      </p>
      <div className="flex flex-col gap-3">
        <SsoButtons googleEnabled={googleEnabled} />
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <input
            name="email"
            type="email"
            placeholder="Work email"
            required
            className={`${AUTH_INPUT_CLS} ${error ? "border-danger" : ""}`}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className={AUTH_INPUT_CLS}
          />
          {error && (
            <AuthError message="That email and password don't match. Try again or reset your password." />
          )}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-[13px] font-semibold text-brand hover:text-teal"
            >
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-brand py-3.5 font-display text-[15px] font-semibold text-white shadow-btn transition-all hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
      <div className="mt-5 text-center text-[13.5px] text-muted">
        New to OrderFlow?{" "}
        <Link href="/signup" className="font-bold text-brand hover:text-teal">
          Create an account
        </Link>
      </div>
    </>
  );
}
