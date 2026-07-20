export default function AppLoading() {
  return (
    <div className="flex flex-col gap-5" aria-busy>
      <div className="h-7 w-64 animate-pulse rounded-lg bg-line" />
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-[104px] animate-pulse rounded-[14px] bg-white shadow-[0_6px_18px_rgba(18,40,75,0.06)]"
          />
        ))}
      </div>
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-[240px] animate-pulse rounded-[14px] bg-white shadow-[0_6px_18px_rgba(18,40,75,0.06)]"
          />
        ))}
      </div>
    </div>
  );
}
