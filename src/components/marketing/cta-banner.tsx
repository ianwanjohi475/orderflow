import Link from "next/link";

export function CtaBanner({
  title = "Stop retyping orders. Start free today.",
  body = "Connect your ERP, forward one order email, and watch it post itself. Free for your first 50 orders.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-6 pb-[clamp(64px,8vw,110px)]">
      <div className="relative mx-auto max-w-site overflow-hidden rounded-3xl bg-navy px-[clamp(28px,5vw,80px)] py-[clamp(48px,6vw,88px)]">
        <div
          className="absolute -top-20 -right-[100px] h-[340px] w-[340px] bg-teal opacity-85"
          style={{ borderRadius: "55% 45% 48% 52% / 50% 55% 45% 50%" }}
        />
        <div
          className="absolute -bottom-[120px] right-[60px] h-[260px] w-[260px] bg-brand"
          style={{ borderRadius: "48% 52% 55% 45% / 52% 46% 54% 48%" }}
        />
        <div
          className="absolute right-[220px] top-10 h-[90px] w-[90px] bg-orange"
          style={{ borderRadius: "52% 48% 50% 50% / 48% 52% 48% 52%" }}
        />
        <div className="relative max-w-[560px]">
          <h2 className="mb-4 font-display text-[clamp(28px,3.4vw,44px)] font-bold leading-[1.15] tracking-[-0.01em] text-white [text-wrap:pretty]">
            {title}
          </h2>
          <p className="mb-8 text-[17px] leading-relaxed text-navysub">{body}</p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/pricing"
              className="rounded-full border-2 border-orange px-8 py-[13px] font-display font-semibold text-orange transition-all hover:bg-orange hover:text-white"
            >
              View pricing
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white px-8 py-[15px] font-display font-semibold text-navy transition-all hover:-translate-y-0.5 hover:text-brand"
            >
              Start free trial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
