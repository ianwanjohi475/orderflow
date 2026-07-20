import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/coming-soon";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <ComingSoon
      title="Settings"
      description="Profile, team invites, notifications, the auto-post threshold slider, billing usage, and the audit log."
      phase="Phase 4"
    />
  );
}
