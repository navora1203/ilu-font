"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { PRODUCT } from "@/lib/brand";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const STAGES = [
  {
    threshold: 0,
    day: "اليوم 1",
    caption: "حبوب نشطة واحمرار واضح",
  },
  {
    threshold: 50,
    day: "اليوم 14",
    caption: "هدأت الحبوب واختفى الاحمرار",
  },
  {
    threshold: 100,
    day: "اليوم 30",
    caption: "تصفّى الأثر واختفت الندبات",
  },
];

function stageFor(value: number) {
  if (value < 33) return STAGES[0];
  if (value < 66) return STAGES[1];
  return STAGES[2];
}

// Fixed "active acne" spots (red, raised) — fade fast.
const ACTIVE_SPOTS = [
  { top: "22%", left: "30%", size: 20 },
  { top: "38%", left: "58%", size: 16 },
  { top: "55%", left: "35%", size: 22 },
  { top: "64%", left: "62%", size: 14 },
  { top: "30%", left: "72%", size: 12 },
];

// Darker scars / post-acne marks — fade slower (gone by day 30).
const DARK_MARKS = [
  { top: "28%", left: "40%", size: 18 },
  { top: "48%", left: "52%", size: 24 },
  { top: "60%", left: "44%", size: 16 },
  { top: "42%", left: "68%", size: 14 },
];

export function Hero({ onOrder }: { onOrder: () => void }) {
  const [value, setValue] = useState(0);
  const stage = stageFor(value);

  const redOpacity = clamp01(1 - value / 45);
  const darkOpacity = clamp01(1 - value / 95);

  return (
    <section id="hero" className="relative overflow-hidden px-4 pb-10 pt-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 text-center lg:order-1 lg:text-right"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sage/15 px-4 py-1.5 text-xs font-medium text-sage">
            <Sparkles className="h-3.5 w-3.5" />
            مفعول مزدوج · نتائج حقيقية
          </span>

          <h1 className="mt-5 font-cairo text-3xl font-extrabold leading-[1.25] text-ink sm:text-4xl lg:text-5xl">
            أوقفي حب الشباب وعالجي ندباته من الداخل — <br className="hidden sm:block" />
            <span className="text-amber">بلا وعود كذابة.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md font-tajawal text-base leading-relaxed text-ink/75 lg:mx-0">
            سيروم إيلو الفعّال يحيد الحبوب النشطة، ويصفّي البقع الداكنة والندبات
            اللي كتخلي وراها — بتركيبة مغربية بدرجة حموضة pH {PRODUCT.ph}.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={onOrder}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber px-7 py-4 font-cairo text-base font-bold text-cream shadow-soft transition-all duration-300 hover:scale-[1.02] sm:w-auto"
            >
              اطلبي الآن · الدفع عند الاستلام
              <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-sm text-ink/60">
              <ShieldCheck className="h-4 w-4 text-sage" />
              شحن مجاني لكل المدن
            </span>
          </div>
        </motion.div>

        {/* Interactive before / after / healing frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2"
        >
          <div className="mx-auto w-full max-w-sm">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-ink/10 shadow-card">
              {/* Base warm skin tone */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f3d9c0] via-[#efc9ad] to-[#e7b593]" />

              {/* Pores texture */}
              <div
                className="absolute inset-0 opacity-40 mix-blend-multiply"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(120,80,60,0.25) 1px, transparent 1.4px)",
                  backgroundSize: "10px 10px",
                }}
              />

              {/* Dark post-acne marks */}
              {DARK_MARKS.map((s, i) => (
                <motion.span
                  key={`d-${i}`}
                  className="absolute rounded-full"
                  style={{
                    top: s.top,
                    left: s.left,
                    width: s.size,
                    height: s.size,
                    background:
                      "radial-gradient(circle, rgba(94,58,42,0.75), rgba(94,58,42,0) 70%)",
                  }}
                  animate={{ opacity: darkOpacity }}
                  transition={{ duration: 0.25 }}
                />
              ))}

              {/* Active red acne bumps */}
              {ACTIVE_SPOTS.map((s, i) => (
                <motion.span
                  key={`a-${i}`}
                  className="absolute rounded-full"
                  style={{
                    top: s.top,
                    left: s.left,
                    width: s.size,
                    height: s.size,
                    background:
                      "radial-gradient(circle, rgba(198,64,52,0.85), rgba(198,64,52,0) 68%)",
                  }}
                  animate={{ opacity: redOpacity, scale: 0.8 + redOpacity * 0.4 }}
                  transition={{ duration: 0.25 }}
                />
              ))}

              {/* Healthy glow that grows as skin heals */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 40%, rgba(255,245,230,0.9), transparent 60%)",
                }}
                animate={{ opacity: clamp01(value / 100) * 0.7 }}
                transition={{ duration: 0.25 }}
              />

              {/* Day badge */}
              <div className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 font-poppins text-xs font-medium text-cream backdrop-blur">
                {stage.day}
              </div>

              {/* Caption */}
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-cream/85 px-4 py-2 text-center backdrop-blur">
                <p className="font-tajawal text-sm font-medium text-ink">
                  {stage.caption}
                </p>
              </div>
            </div>

            {/* Timeline slider */}
            <div className="mt-5">
              <input
                type="range"
                min={0}
                max={100}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                aria-label="اسحبي لرؤية النتائج عبر الأيام"
                className="ilu-range w-full"
                dir="ltr"
              />
              <div className="mt-2 flex justify-between font-poppins text-xs font-medium text-ink/60" dir="ltr">
                <span>Day 1</span>
                <span>Day 14</span>
                <span>Day 30</span>
              </div>
              <p className="mt-1 text-center text-xs text-ink/50">
                اسحبي الشريط لرؤية رحلة تعافي البشرة
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
