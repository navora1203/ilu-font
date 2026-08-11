import { Truck } from "lucide-react";

/**
 * Sticky top notification bar (Soft Sage Green) announcing free, fast COD
 * shipping across Morocco. Text is set in Deep Ink Brown for contrast.
 */
export function NotificationBar() {
  return (
    <div className="sticky top-0 z-50 bg-sage text-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
        <Truck className="h-4 w-4 shrink-0" aria-hidden />
        <span>🚚 شحن مجاني وسريع لكافة المدن المغربية والدفع عند الاستلام</span>
      </div>
    </div>
  );
}
