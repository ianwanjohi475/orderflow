import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/app-shell";
import { auth } from "@/lib/auth";

export const metadata = {
  title: { default: "Dashboard", template: "%s · OrderFlow" },
};

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/app/dashboard");

  return (
    <AppShell
      user={{
        name: session.user.name ?? "User",
        email: session.user.email ?? "",
        role: session.user.role || "Reviewer",
      }}
    >
      {children}
    </AppShell>
  );
}
