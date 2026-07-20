"use server";

import { hash } from "bcryptjs";
import { db } from "@/lib/db";

export interface AuthResult {
  ok: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(data: FormData, key: string): string {
  const v = data.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function signUp(data: FormData): Promise<AuthResult> {
  const name = str(data, "name");
  const email = str(data, "email").toLowerCase();
  const company = str(data, "company");
  const password = data.get("password");

  if (!name) return { ok: false, error: "Please enter your full name." };
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid work email." };
  }
  if (typeof password !== "string" || password.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters." };
  }

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return {
      ok: false,
      error: "An account with that email already exists. Try signing in.",
    };
  }

  try {
    await db.user.create({
      data: {
        name,
        email,
        company: company || null,
        passwordHash: await hash(password, 10),
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong creating your account. Please try again." };
  }
}
