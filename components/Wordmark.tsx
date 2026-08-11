import { clsx } from "@/lib/clsx";

/**
 * The ILU wordmark.
 *
 * "ILU" is set in Poppins (uppercase, Latin), and directly beneath it sits the
 * Arabic "إيلو" in Tajawal. Per the brand bible the two dots of the letter "ي"
 * are amber — since we can't recolour half a glyph, we approximate by tinting
 * the "ي" itself in Sunset Amber, which reads as the signature amber dots.
 */
export function Wordmark({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const latin = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  }[size];

  const arabic = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  }[size];

  return (
    <div className={clsx("ilu-wordmark flex flex-col items-center", className)}>
      <span
        className={clsx(
          "font-poppins font-semibold uppercase tracking-[0.35em] text-ink",
          latin,
        )}
      >
        ILU
      </span>
      <span className={clsx("font-tajawal font-medium text-ink", arabic)}>
        إ<span className="text-amber">ي</span>لو
      </span>
    </div>
  );
}
