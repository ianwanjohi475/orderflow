import type { Metadata } from "next";
import { LegalDoc } from "@/components/marketing/legal-doc";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "PayChase Terms of Use.",
};

export default function TermsPage() {
  return <LegalDoc doc="terms" />;
}
