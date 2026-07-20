import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth/signup-form";
import { auth, googleEnabled } from "@/lib/auth";

export const metadata: Metadata = { title: "Create your account" };

export default async function SignupPage() {
  const session = await auth();
  if (session) redirect("/app/dashboard");
  return <SignupForm googleEnabled={googleEnabled} />;
}
