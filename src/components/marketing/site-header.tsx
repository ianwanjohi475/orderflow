"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BlobLogo } from "./blob-logo";

const NAV_ITEMS = [
  { label: "Product", href: "/product" },
  { label: "Features", href: "/features" },
  { label: "Integrations", href: "/integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Swap "Sign in" for "Dashboard" when a session exists, without making
  // the statically-rendered marketing pages dynamic.
  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((s: { user?: unknown } | null) => setAuthed(Boolean(s?.user)))
      .catch(() => setAuthed(false));
  }, []);

  const accountHref = authed ? "/app/dashboard" : "/login";
  const accountLabel = authed ? "Dashboard" : "Sign in";

  return (
    <header className="sticky top-0 z-[100] border-b border-line-soft bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-site items-center justify-between gap-6 px-6">
        <BlobLogo />
        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 min-[901px]:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] transition-colors hover:text-brand ${
                  active ? "font-bold text-brand" : "font-medium text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-4 min-[901px]:flex">
          <Link
            href="/faq"
            aria-label="Search docs and FAQs"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-mist hover:text-brand"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.5" y2="16.5" />
            </svg>
          </Link>
          <Link
            href={accountHref}
            className="text-[15px] font-semibold text-ink transition-colors hover:text-brand"
          >
            {accountLabel}
          </Link>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-brand px-[26px] py-3 font-display text-[15px] font-semibold text-white shadow-btn transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-btnHover"
          >
            Book a demo
          </Link>
        </div>
        {/* Mobile hamburger */}
        <button
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl border border-line-input bg-white min-[901px]:hidden"
        >
          <span
            className={`h-0.5 w-5 rounded-sm bg-navy transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 rounded-sm bg-navy transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 rounded-sm bg-navy transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <nav className="flex flex-col gap-1 border-b border-line-soft bg-white px-6 pb-5 pt-3 min-[901px]:hidden">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-[10px] px-2 py-3 font-semibold text-navy hover:bg-mist"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={accountHref}
            onClick={() => setMenuOpen(false)}
            className="rounded-[10px] px-2 py-3 font-semibold text-brand hover:bg-mist"
          >
            {accountLabel}
          </Link>
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-full bg-brand py-[13px] text-center font-display font-semibold text-white"
          >
            Book a demo
          </Link>
        </nav>
      )}
    </header>
  );
}
