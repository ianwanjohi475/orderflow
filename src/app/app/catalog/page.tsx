import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Catalog" };

export default function CatalogPage() {
  return (
    <ComingSoon
      title="Catalog"
      description="Products, the alias manager, and the unmatched-terms tab — synced from your ERP."
      phase="Phase 4"
    />
  );
}
