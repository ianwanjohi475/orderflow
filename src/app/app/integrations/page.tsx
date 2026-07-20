import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Integrations" };

export default function AppIntegrationsPage() {
  return (
    <ComingSoon
      title="Integrations"
      description="ERP connection cards with connection status and a mock test-connection flow."
      phase="Phase 4"
    />
  );
}
