"use server";

import { db } from "@/lib/db";

export interface FormResult {
  ok: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(data: FormData, key: string): string {
  const v = data.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function submitDemoRequest(data: FormData): Promise<FormResult> {
  const fullName = str(data, "fullName");
  const company = str(data, "company");
  const email = str(data, "email");

  if (!fullName || !company) {
    return { ok: false, error: "Please fill in your name and company." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid work email." };
  }

  try {
    await db.demoRequest.create({
      data: {
        fullName,
        company,
        email,
        erp: str(data, "erp") || null,
        ordersPerMonth: str(data, "ordersPerMonth") || null,
        message: str(data, "message") || null,
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong saving your request. Please try again." };
  }
}

export async function submitConnectorRequest(
  data: FormData,
): Promise<FormResult> {
  const name = str(data, "name");
  const email = str(data, "email");
  const erp = str(data, "erp");

  if (!name || !erp) {
    return { ok: false, error: "Please fill in your name and ERP." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid work email." };
  }

  try {
    await db.connectorRequest.create({
      data: { name, email, erp, details: str(data, "details") || null },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong saving your request. Please try again." };
  }
}
