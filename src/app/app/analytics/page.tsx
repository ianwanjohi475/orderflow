import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <ComingSoon
      title="Analytics"
      description="Report tabs with charts — auto-post rate, exception reasons, and hours saved per month."
      phase="Phase 4"
    />
  );
}
