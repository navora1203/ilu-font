"use client";

import { motion } from "framer-motion";
import { CheckCircle2, PhoneCall, MessageCircle, Droplet, Hand, Sparkles } from "lucide-react";
import type { OrderPayload } from "@/lib/order";
import { WHATSAPP_NUMBER } from "@/lib/brand";

const STEPS = [
  { icon: Droplet, text: "نظّفي وجهكِ بغسول لطيف" },
  { icon: Hand, text: "ضعي بضع قطرات صباحاً ومساءً" },
  { icon: Sparkles, text: "دلّكي بلطف حتى التشرّب الكامل" },
];

export function ThankYou({
  payload,
  onClose,
}: {
  payload: OrderPayload;
  onClose: () => void;
}) {
  const waText = encodeURIComponent(
    `مرحباً ILU 👋، لقد أكدت طلبي رقم ${payload.order_id} وأود تأكيد العنوان.`,
  );
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-cream p-6 text-center sm:p-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.05 }}
        className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage/20 text-sage"
      >
        <CheckCircle2 className="h-9 w-9" />
      </motion.div>

      <h3 className="mt-5 font-cairo text-2xl font-extrabold text-ink">
        تم حجز طلبيتكِ بنجاح! 🎉
      </h3>
      <p className="mt-2 inline-flex items-center gap-1.5 font-tajawal text-sm text-ink/75">
        <PhoneCall className="h-4 w-4 text-amber" />
        سنتصل بكِ هاتفياً خلال 10 دقائق لتأكيد العنوان والشحن.
      </p>

      <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs text-ink/60">
        رقم الطلب:
        <span className="font-poppins font-semibold text-ink">
          {payload.order_id}
        </span>
        · {payload.total_paid_cod}
      </div>

      {/* Usage recap */}
      <div className="mt-7 rounded-3xl border border-ink/10 bg-white/60 p-5 text-right">
        <h4 className="font-cairo text-base font-bold text-ink">
          بانتظار وصول طلبكِ — إليكِ طريقة الاستعمال:
        </h4>
        <ul className="mt-3 space-y-3">
          {STEPS.map((s, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber/15 text-amber">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="font-tajawal text-sm text-ink/80">{s.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-sage px-6 py-4 font-cairo text-base font-bold text-cream transition-all duration-300 hover:scale-[1.02]"
      >
        <MessageCircle className="h-5 w-5" />
        تواصلي مع دعم VIP عبر واتساب
      </a>

      <button
        type="button"
        onClick={onClose}
        className="mt-3 w-full rounded-2xl px-6 py-3 font-tajawal text-sm text-ink/60 transition-colors hover:bg-ink/5"
      >
        العودة إلى المتجر
      </button>
    </motion.div>
  );
}
