import Link from "next/link";

export function BlobMark({ size = 34 }: { size?: number }) {
  const s = size / 34;
  return (
    <span
      className="relative inline-block"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <span
        className="absolute bg-brand"
        style={{
          left: 0,
          top: 4 * s,
          width: 22 * s,
          height: 22 * s,
          borderRadius: "58% 42% 55% 45% / 50% 55% 45% 50%",
        }}
      />
      <span
        className="absolute bg-teal opacity-90"
        style={{
          left: 10 * s,
          top: 0,
          width: 18 * s,
          height: 18 * s,
          borderRadius: "45% 55% 50% 50% / 55% 45% 55% 45%",
        }}
      />
      <span
        className="absolute bg-orange"
        style={{
          left: 14 * s,
          top: 14 * s,
          width: 14 * s,
          height: 14 * s,
          borderRadius: "50% 50% 45% 55% / 45% 55% 50% 50%",
        }}
      />
    </span>
  );
}

export function BlobLogo({
  size = 34,
  textSize = 21,
  href = "/",
}: {
  size?: number;
  textSize?: number;
  href?: string;
}) {
  return (
    <Link href={href} className="flex items-center gap-2.5">
      <BlobMark size={size} />
      <span
        className="font-display font-bold text-navy"
        style={{ fontSize: textSize }}
      >
        OrderFlow
      </span>
    </Link>
  );
}
