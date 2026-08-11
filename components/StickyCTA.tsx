"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OFFER } from "@/lib/brand";

/**
 * Floating bottom call-to-action. Appears once the user scrolls past the hero
 * and auto-scrolls to the buy section (where the checkout modal is triggered).
 * Hidden while the checkout modal is open.
 */
export function StickyCTA({ hidden }: { hidden: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToBuy = () => {
    document.getElementById("buy")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-30 p-3"
        >
          <div className="mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-ink/10 bg-cream/90 p-2 shadow-soft backdrop-blur-md">
            <div className="ps-2 text-right">
              <p className="font-poppins text-lg font-semibold leading-none text-ink">
                {OFFER.singlePrice}
                <span className="mr-1 font-tajawal text-xs">
                  {OFFER.currency}
                </span>
              </p>
              <p className="text-[11px] text-sage">شحن مجاني</p>
            </div>
            <button
              type="button"
              onClick={goToBuy}
              className="flex-1 animate-pulse-amber rounded-xl bg-amber px-4 py-3.5 font-cairo text-sm font-bold text-cream transition-all duration-300 hover:scale-[1.02]"
            >
              اضغطي هنا للطلب والدفع عند الاستلام
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
