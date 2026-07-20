import type { CSSProperties } from "react";

const SHAPES = [
  "58% 42% 52% 48% / 50% 56% 44% 50%",
  "45% 55% 48% 52% / 55% 44% 56% 45%",
  "52% 48% 55% 45% / 48% 52% 48% 52%",
  "55% 45% 50% 50% / 48% 55% 45% 52%",
  "48% 52% 55% 45% / 52% 46% 54% 48%",
  "54% 46% 50% 50% / 48% 54% 46% 52%",
] as const;

/** Decorative organic blob shape used throughout the marketing design. */
export function Blob({
  className = "",
  shape = 0,
  style,
}: {
  className?: string;
  shape?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={`absolute ${className}`}
      style={{ borderRadius: SHAPES[shape % SHAPES.length], ...style }}
    />
  );
}

/** Teal check mark used in feature lists. */
export function Check({
  size = 15,
  color = "#16A085",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
