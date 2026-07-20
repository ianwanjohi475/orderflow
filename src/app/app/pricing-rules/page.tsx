import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Pricing rules" };

export default function PricingRulesPage() {
  return (
    <ComingSoon
      title="Pricing rules"
      description="The rule list with priority ordering and a test panel for trying rules against sample order lines."
      phase="Phase 4"
    />
  );
}
