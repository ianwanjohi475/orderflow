import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Exceptions" };

export default function ExceptionsPage() {
  return (
    <ComingSoon
      title="Exception inbox"
      description="The kanban triage board with drag-between-columns, where flagged orders open in the Order Review screen."
      phase="Phase 3"
    />
  );
}
