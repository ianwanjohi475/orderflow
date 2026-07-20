"use client";

import { useState } from "react";

function fmt(n: number): string {
  return "€" + n.toLocaleString("en-US");
}

export function PricingEstimator() {
  const [volume, setVolume] = useState(800);

  const tier =
    volume <= 300
      ? { name: "Starter", rate: 0.79, base: 0 }
      : volume <= 2000
        ? { name: "Growth", rate: 0.49, base: 99 }
        : { name: "Enterprise", rate: 0.35, base: 499 };

  const cost = Math.round(tier.base + volume * tier.rate);
  const manualCost = Math.round(((volume * 4) / 60) * 28);
  const savings = Math.max(0, manualCost - cost);

  return (
    <div className="mx-auto max-w-[720px] rounded-2xl border border-line bg-white p-8 shadow-[0_14px_36px_rgba(18,40,75,0.08)]">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <label
          htmlFor="vol"
          className="font-display text-base font-semibold text-navy"
        >
          How many orders per month?
        </label>
        <span className="font-display text-[22px] font-bold text-brand">
          {volume.toLocaleString("en-US")}
          {volume >= 5000 ? "+" : ""} orders
        </span>
      </div>
      <input
        id="vol"
        type="range"
        min={50}
        max={5000}
        step={50}
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        className="h-[34px] w-full cursor-pointer"
      />
      <div className="mb-5 flex justify-between text-xs text-faint">
        <span>50</span>
        <span>5,000+</span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-cloud px-[22px] py-[18px]">
        <div>
          <div className="text-[13px] text-muted">
            Estimated monthly cost on{" "}
            <b className="text-navy">{tier.name}</b>
          </div>
          <div className="font-display text-[34px] font-extrabold text-navy">
            {fmt(cost)}
            <span className="text-[15px] font-semibold text-muted"> / mo</span>
          </div>
          <div className="text-[12.5px] text-muted">
            {fmt(tier.base)} base + €{tier.rate.toFixed(2)} per order
          </div>
        </div>
        <div className="text-right">
          <div className="text-[13px] text-muted">
            vs. manual entry (~4 min/order at €28/h)
          </div>
          <div className="font-display text-xl font-bold text-teal">
            {fmt(savings)} saved / mo
          </div>
        </div>
      </div>
    </div>
  );
}
