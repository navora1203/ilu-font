"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Plus } from "lucide-react";
import { OFFER } from "@/lib/brand";

/**
 * The high-profit, 10-second post-checkout upsell.
 *
 * Rendered on a high-contrast Deep Ink Brown surface with a draining countdown
 * bar. If the customer neither accepts nor declines before the timer expires,
 * we auto-decline (keep the original single bottle) so they are never trapped.
 */
export function UpsellOverlay({
  onAccept,
  onDecline,
}: {
  onAccept: () => void;
  onDecline: () => void;
}) {
  const total = OFFER.upsellCountdownSeconds;
  const [remaining, setRemaining] = useState<number>(total);
  // Guard against the timeout firing decline after a manual choice.
  const settled = useRef(false);

  useEffect(() => {
    const started = Date.now();
    const id = window.setInterval(() => {
      const elapsed = (Date.now() - started) / 1000;
      const left = Math.max(0, total - elapsed);
      setRemaining(left);
      if (left <= 0) {
        window.clearInterval(id);
        if (!settled.current) {
          settled.current = true;
          onDecline();
        }
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [total, onDecline]);

  const accept = () => {
    if (settled.current) return;
    settled.current = true;
    onAccept();
  };
  const decline = () => {
    if (settled.current) return;
    settled.current = true;
    onDecline();
  };

  const pct = Math.max(0, (remaining / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col bg-ink p-6 text-cream sm:p-8"
    >
      {/* Countdown bar */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs text-cream/70">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            العرض ينتهي خلال
          </span>
          <span className="font-poppins font-semibold text-amber">
            {Math.ceil(remaining)}s
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-cream/15">
          <motion.div
            className="h-full rounded-full bg-amber"
            initial={{ width: "100%" }}
            animate={{ width: `${pct}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </div>
      </div>

      <h3 className="font-cairo text-xl font-extrabold leading-snug sm:text-2xl">
        انتظري! عرض الروتين الكامل ينتهي خلال 10 ثوانٍ ⏱️
      </h3>

      <p className="mt-3 font-tajawal text-sm leading-relaxed text-cream/80">
        أضيفي قنينة ثانية من سيروم إيلو لروتينكِ بـ{" "}
        <span className="font-bold text-amber">+{OFFER.upsellAddOn} درهم</span>{" "}
        فقط! ليصبح المجموع{" "}
        <span className="font-bold text-cream">{OFFER.bundlePrice} درهم</span>{" "}
        <span className="text-cream/50 line-through">
          (بدل {OFFER.bundleAnchor} درهم)
        </span>{" "}
        لتضمني تصفية شاملة وحماية من عودة الحبوب.
      </p>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={accept}
          className="flex w-full animate-pulse-amber items-center justify-center gap-2 rounded-2xl bg-amber px-6 py-4 font-cairo text-base font-bold text-ink transition-all duration-300 hover:scale-[1.02]"
        >
          <Plus className="h-5 w-5" />
          نعم، أضيفي القنينة الثانية بـ {OFFER.upsellAddOn} درهم
        </button>
        <button
          type="button"
          onClick={decline}
          className="w-full rounded-2xl border border-cream/25 px-6 py-3.5 font-tajawal text-sm text-cream/80 transition-colors duration-300 hover:bg-cream/10"
        >
          لا شكراً، أريد قنينة واحدة بـ {OFFER.singlePrice} درهم فقط
        </button>
      </div>
    </motion.div>
  );
}
