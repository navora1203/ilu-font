"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { CheckoutForm } from "./CheckoutForm";
import { UpsellOverlay } from "./UpsellOverlay";
import { ThankYou } from "./ThankYou";
import {
  buildPayload,
  generateOrderId,
  sendLead,
  type Lead,
  type OrderPayload,
} from "@/lib/order";

type Stage = "form" | "upsell" | "thankyou";

export function CheckoutFlow({
  open,
  onClose,
  onQuantityChange,
}: {
  open: boolean;
  onClose: () => void;
  onQuantityChange: (qty: number) => void;
}) {
  const [stage, setStage] = useState<Stage>("form");
  const [submitting, setSubmitting] = useState(false);
  const [payload, setPayload] = useState<OrderPayload | null>(null);
  const orderRef = useRef<{ id: string; lead: Lead } | null>(null);

  // Lock background scroll while the modal is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const reset = () => {
    setStage("form");
    setSubmitting(false);
    setPayload(null);
    orderRef.current = null;
    onQuantityChange(1);
  };

  const close = () => {
    onClose();
    // Delay reset until the exit animation has played.
    window.setTimeout(reset, 250);
  };

  const handleSubmit = (lead: Lead) => {
    setSubmitting(true);
    const id = generateOrderId();
    orderRef.current = { id, lead };

    // Capture the lead immediately (exit-safe) before showing the upsell.
    const single = buildPayload(id, lead, "single");
    setPayload(single);
    sendLead(single);

    // Brief confirmation beat, then reveal the upsell.
    window.setTimeout(() => {
      setSubmitting(false);
      setStage("upsell");
    }, 550);
  };

  const acceptUpsell = () => {
    if (!orderRef.current) return;
    const upgraded = buildPayload(
      orderRef.current.id,
      orderRef.current.lead,
      "double",
    );
    setPayload(upgraded);
    sendLead(upgraded);
    onQuantityChange(2);
    setStage("thankyou");
  };

  const declineUpsell = () => setStage("thankyou");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          dir="rtl"
        >
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={() => {
              if (stage !== "upsell") close();
            }}
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            className="no-scrollbar relative max-h-[92vh] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-t-[2rem] bg-cream shadow-soft sm:rounded-[2rem]"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Close button — hidden during the upsell to keep focus on the choice */}
            {stage !== "upsell" && (
              <button
                type="button"
                aria-label="إغلاق"
                onClick={close}
                className="absolute left-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-cream/80 text-ink/60 backdrop-blur transition-colors hover:bg-ink/10"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              {stage === "form" && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 pt-14 sm:p-8 sm:pt-14"
                >
                  <CheckoutForm submitting={submitting} onSubmit={handleSubmit} />
                </motion.div>
              )}

              {stage === "upsell" && (
                <motion.div
                  key="upsell"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <UpsellOverlay
                    onAccept={acceptUpsell}
                    onDecline={declineUpsell}
                  />
                </motion.div>
              )}

              {stage === "thankyou" && payload && (
                <motion.div
                  key="thankyou"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pt-8"
                >
                  <ThankYou payload={payload} onClose={close} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
