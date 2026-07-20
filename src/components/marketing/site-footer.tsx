import Link from "next/link";
import { BlobLogo } from "./blob-logo";

const FOOTER_LINKS = [
  { label: "Documentation", href: "/faq" },
  { label: "Support", href: "/faq" },
  { label: "FAQs", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
] as const;

const SOCIALS = [
  {
    label: "LinkedIn",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.9c0-1.88-.03-4.3-2.62-4.3-2.63 0-3.03 2.05-3.03 4.17V23H8V8z" />
      </svg>
    ),
  },
  {
    label: "X",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.3 17.4z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.53A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12c1.88.53 9.38.53 9.38.53s7.5 0 9.38-.53a3 3 0 0 0 2.12-2.12A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
      </svg>
    ),
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-foot px-6 pb-10 pt-14 text-center">
      <div className="mx-auto flex max-w-site flex-col items-center gap-7">
        <BlobLogo size={28} textSize={18} />
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {FOOTER_LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-[15px] font-medium text-slate2 transition-colors hover:text-brand"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-3.5">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href="#"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-input bg-white text-slate2 transition-all hover:border-brand hover:bg-brand hover:text-white"
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p className="text-[13.5px] text-muted">
          © 2026 OrderFlow, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
