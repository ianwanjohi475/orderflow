/**
 * Placeholder for a not-yet-provided photo/illustration, mirroring the
 * image-slot element in the design reference.
 */
export function ImageSlot({
  shape = "rect",
  placeholder = "Photo",
  className = "",
}: {
  shape?: "rect" | "circle";
  placeholder?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden border border-dashed border-line-strong bg-mist text-center text-[11px] font-semibold leading-tight text-faint ${
        shape === "circle" ? "rounded-full" : "rounded-none"
      } ${className}`}
      role="img"
      aria-label={placeholder}
    >
      <span className="px-2">{placeholder}</span>
    </div>
  );
}
