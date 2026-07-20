"use client";

import { useState } from "react";

export interface AccordionItem {
  title: string;
  body: string;
  isNew?: boolean;
  /** Accent color when open. Defaults to brand blue. */
  color?: string;
}

/**
 * Shared expand/collapse accordion used by the home features list,
 * the pricing billing FAQ, and the support FAQ.
 */
export function Accordion({
  items,
  defaultOpen = -1,
  large = false,
}: {
  items: AccordionItem[];
  defaultOpen?: number;
  large?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="flex flex-col gap-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const color = item.color ?? "#1B4DB1";
        return (
          <div
            key={item.title}
            className={`overflow-hidden bg-white transition-colors ${
              large
                ? "rounded-[14px] shadow-[0_6px_18px_rgba(18,40,75,0.06)]"
                : "rounded-[14px] shadow-cardSm"
            }`}
            style={{ border: `1px solid ${isOpen ? color : "#E8ECF3"}` }}
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-3.5 px-5 py-[18px] text-left font-display"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[17px] font-semibold transition-all duration-200"
                style={{
                  background: isOpen ? color : "#F0F4FB",
                  color: isOpen ? "#ffffff" : "#1B4DB1",
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
              <span
                className={`flex-1 font-semibold text-navy ${large ? "text-[17px]" : "text-[15.5px]"}`}
              >
                {item.title}
              </span>
              {item.isNew && (
                <span className="rounded-full bg-orange px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-white">
                  NEW
                </span>
              )}
            </button>
            <div
              className="overflow-hidden transition-all duration-300"
              style={{
                maxHeight: isOpen ? 320 : 0,
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p
                className={`m-0 pb-[18px] pr-5 text-slate2 ${
                  large
                    ? "pl-[66px] text-[15px] leading-[1.65]"
                    : "pl-[62px] text-[14.5px] leading-[1.65]"
                }`}
              >
                {item.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
