import type { Metadata } from "next";
import { LegalDoc } from "@/components/marketing/legal-doc";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "OrderFlow Privacy Policy.",
};

export default function PrivacyPage() {
  return <LegalDoc doc="privacy" />;
}
