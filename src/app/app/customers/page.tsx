import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return (
    <ComingSoon
      title="Customers"
      description="The customer list with detail drawer — order history, alias memory, and ERP account mapping per customer."
      phase="Phase 4"
    />
  );
}
