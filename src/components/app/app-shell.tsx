"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState } from "react";

export interface ShellUser {
  name: string;
  email: string;
  role: string;
}

interface NavItem {
  label: string;
  href: string;
  paths: string[];
  badge?: number;
}

function NavIcon({ paths }: { paths: string[] }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/app/dashboard", paths: ["M3 3h8v8H3zM13 3h8v5h-8zM13 12h8v9h-8zM3 15h8v6H3z"] },
  { label: "Orders", href: "/app/orders", paths: ["M4 4h16v16H4z", "M4 9h16", "M9 9v11"] },
  { label: "Exceptions", href: "/app/exceptions", paths: ["M12 9v4", "M12 16.5v.5", "M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"] },
  { label: "Customers", href: "/app/customers", paths: ["M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M23 21v-2a4 4 0 0 0-3-3.9", "M16 3.1a4 4 0 0 1 0 7.8"] },
  { label: "Catalog", href: "/app/catalog", paths: ["M21 8 12 3 3 8l9 5 9-5z", "M3 8v8l9 5 9-5V8", "M12 13v8"] },
  { label: "Pricing rules", href: "/app/pricing-rules", paths: ["M20 7h-9", "M14 17H5", "M17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"] },
  { label: "Integrations", href: "/app/integrations", paths: ["M9 3v6a3 3 0 0 1-6 0V3", "M6 12v9", "M18 3v4", "M15 10h6l-3 5h3l-4 6v-7h-3z"] },
  { label: "Analytics", href: "/app/analytics", paths: ["M3 20 9 8l4 8 3-5 5 9z"] },
  { label: "Settings", href: "/app/settings", paths: ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"] },
];

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function SidebarContent({
  active,
  exceptionCount,
  user,
  onNavigate,
}: {
  active: string;
  exceptionCount: number;
  user: ShellUser;
  onNavigate?: () => void;
}) {
  return (
    <aside className="flex h-full w-[216px] flex-col bg-navy">
      <Link href="/" className="flex items-center gap-2.5 p-[20px_20px_24px]">
        <span className="relative inline-block h-7 w-7" aria-hidden>
          <span className="absolute left-0 top-[3px] h-[18px] w-[18px] bg-[#4A7BE0]" style={{ borderRadius: "58% 42% 55% 45% / 50% 55% 45% 50%" }} />
          <span className="absolute left-2 top-0 h-[15px] w-[15px] bg-teal opacity-95" style={{ borderRadius: "45% 55% 50% 50% / 55% 45% 55% 45%" }} />
          <span className="absolute left-[11px] top-3 h-3 w-3 rounded-full bg-orange" />
        </span>
        <span className="font-display text-[17px] font-bold text-white">
          OrderFlow
        </span>
      </Link>
      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        {NAV_ITEMS.map((item) => {
          const isActive = active.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-white/[0.12] font-bold text-white"
                  : "font-medium text-sidebarIcon hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              <NavIcon paths={item.paths} />
              {item.label}
              {item.label === "Exceptions" && exceptionCount > 0 && (
                <span className="ml-auto rounded-full bg-orange px-2 py-0.5 text-[11px] font-bold text-white">
                  {exceptionCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center gap-2.5 border-t border-white/10 px-5 py-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal text-[13px] font-bold text-white">
          {initialsOf(user.name)}
        </span>
        <div className="leading-[1.3]">
          <div className="text-[13px] font-semibold text-white">{user.name}</div>
          <div className="text-[11.5px] text-sidebarIcon">{user.role}</div>
        </div>
      </div>
    </aside>
  );
}

export function AppShell({
  user,
  exceptionCount = 0,
  children,
}: {
  user: ShellUser;
  exceptionCount?: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent): void {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="flex min-h-screen bg-cloud text-sm text-ink">
      {/* Desktop sidebar */}
      <div className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <SidebarContent
          active={pathname}
          exceptionCount={exceptionCount}
          user={user}
        />
      </div>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[200] lg:hidden">
          <div
            className="absolute inset-0 bg-navy/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 shadow-pop">
            <SidebarContent
              active={pathname}
              exceptionCount={exceptionCount}
              user={user}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-[100] flex h-[60px] items-center gap-3 border-b border-line bg-white px-4 sm:gap-4 sm:px-6">
          <button
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate2 hover:bg-mist lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
          <form
            className="flex w-full max-w-[280px] items-center gap-2 rounded-full border border-line bg-cloud px-4 py-2 text-muted"
            onSubmit={(e) => {
              e.preventDefault();
              const q = new FormData(e.currentTarget).get("q");
              router.push(
                `/app/orders${q ? `?q=${encodeURIComponent(String(q))}` : ""}`,
              );
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.5" y2="16.5" />
            </svg>
            <input
              name="q"
              placeholder="Search orders, customers, SKUs…"
              className="w-full border-none bg-transparent text-[13.5px] text-ink outline-none placeholder:text-muted"
              aria-label="Search"
            />
          </form>
          <span className="flex-1" />
          <span className="hidden items-center gap-1.5 rounded-full bg-teal/10 px-3 py-[5px] text-xs font-bold text-teal-dark sm:inline-flex">
            <span className="h-[7px] w-[7px] rounded-full bg-teal" />
            Live
          </span>
          <div className="relative flex items-center gap-1" ref={menuRef}>
            <button
              aria-label="Notifications"
              onClick={() => {
                setNotifOpen((v) => !v);
                setUserMenuOpen(false);
              }}
              className="relative flex h-[38px] w-[38px] items-center justify-center rounded-full text-slate2 hover:bg-mist"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.7 21a2 2 0 0 1-3.4 0" />
              </svg>
              <span className="absolute right-2 top-[7px] h-2 w-2 rounded-full border-2 border-white bg-orange" />
            </button>
            <Link
              href="/faq"
              aria-label="Help"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-slate2 hover:bg-mist"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.2 9a2.8 2.8 0 0 1 5.5.9c0 1.8-2.7 2.3-2.7 3.6" />
                <circle cx="12" cy="17" r="0.6" fill="currentColor" />
              </svg>
            </Link>
            <button
              aria-label="Account menu"
              onClick={() => {
                setUserMenuOpen((v) => !v);
                setNotifOpen(false);
              }}
              className="ml-1 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-teal text-[12.5px] font-bold text-white ring-offset-2 transition-shadow hover:ring-2 hover:ring-brand/40"
            >
              {initialsOf(user.name)}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 w-[300px] rounded-[14px] border border-line bg-white p-2 shadow-pop">
                <div className="px-3 py-2 font-display text-[13.5px] font-semibold text-navy">
                  Notifications
                </div>
                <div className="rounded-[10px] bg-cloud px-3 py-6 text-center text-[13px] text-muted">
                  You&apos;re all caught up. New exceptions and posted orders
                  will show up here.
                </div>
              </div>
            )}
            {userMenuOpen && (
              <div className="absolute right-0 top-12 w-[240px] rounded-[14px] border border-line bg-white p-2 shadow-pop">
                <div className="border-b border-line-row px-3 pb-2.5 pt-2">
                  <div className="text-[13.5px] font-bold text-navy">
                    {user.name}
                  </div>
                  <div className="truncate text-xs text-muted">{user.email}</div>
                </div>
                <Link
                  href="/app/settings"
                  className="mt-1 block rounded-[8px] px-3 py-2 text-[13.5px] font-medium text-ink hover:bg-mist"
                >
                  Settings
                </Link>
                <Link
                  href="/"
                  className="block rounded-[8px] px-3 py-2 text-[13.5px] font-medium text-ink hover:bg-mist"
                >
                  Marketing site
                </Link>
                <button
                  onClick={() => void signOut({ callbackUrl: "/" })}
                  className="mt-1 block w-full rounded-[8px] border-t border-line-row px-3 py-2 text-left text-[13.5px] font-semibold text-danger hover:bg-danger/[0.06]"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="flex flex-1 flex-col p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
