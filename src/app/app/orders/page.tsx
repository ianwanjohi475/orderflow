import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <ComingSoon
      title="Orders"
      description="The filterable, sortable order table with status pills and CSV export — driven by the seeded database."
      phase="Phase 3"
    />
  );
}
