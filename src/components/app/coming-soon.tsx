import Link from "next/link";

/**
 * Structured placeholder for app screens that get their full build in a
 * later phase. Gives every sidebar destination a real, navigable page with
 * a designed empty state.
 */
export function ComingSoon({
  title,
  description,
  phase,
}: {
  title: string;
  description: string;
  phase: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-display text-[21px] font-bold text-navy">{title}</h1>
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[14px] bg-white p-10 text-center shadow-[0_6px_18px_rgba(18,40,75,0.06)]">
        <div className="relative mb-6 h-[120px] w-[130px]">
          <span
            className="absolute left-1 top-3 h-20 w-20 bg-brand/10"
            style={{ borderRadius: "58% 42% 52% 48% / 50% 56% 44% 50%" }}
          />
          <span
            className="absolute bottom-0 right-1 h-16 w-16 bg-teal/15"
            style={{ borderRadius: "45% 55% 48% 52% / 55% 44% 56% 45%" }}
          />
          <span
            className="absolute right-7 top-0 h-9 w-9 bg-orange/20"
            style={{ borderRadius: "52% 48% 55% 45% / 48% 52% 48% 52%" }}
          />
        </div>
        <div className="mb-2 font-display text-[17px] font-bold text-navy">
          Nothing here yet
        </div>
        <p className="mb-6 max-w-[440px] text-sm leading-relaxed text-slate2">
          {description} This screen ships in {phase}.
        </p>
        <Link
          href="/app/dashboard"
          className="rounded-full border-[1.5px] border-line-input px-5 py-2 text-[13.5px] font-semibold text-brand transition-all hover:border-brand hover:bg-mist"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
