"use client";

import { motion } from "framer-motion";
import { FlaskConical, Leaf, Sun, Droplets, BadgeCheck, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { PRODUCT } from "@/lib/brand";

interface Ingredient {
  icon: LucideIcon;
  name: string;
  nameAr: string;
  desc: string;
  tone: "amber" | "sage";
}

const INGREDIENTS: Ingredient[] = [
  {
    icon: FlaskConical,
    name: "Salicylic Acid",
    nameAr: "أسيد ساليسيليك",
    desc: "يتغلغل في المسام، يقضي على البكتيريا المسببة للحبوب ويقلل اللمعان الزائد.",
    tone: "sage",
  },
  {
    icon: Leaf,
    name: "Willow Bark",
    nameAr: "مستخلص الصفصاف",
    desc: "مضاد طبيعي قوي للالتهابات ويهدئ احمرار البشرة المتهيجة.",
    tone: "sage",
  },
  {
    icon: Sun,
    name: "Vitamin C",
    nameAr: "فيتامين سي",
    desc: "يستهدف التصبغات والبقع الداكنة التي تتركها الحبوب ويوحد لون البشرة.",
    tone: "amber",
  },
  {
    icon: Droplets,
    name: "Vitamin E & Aloe Vera",
    nameAr: "فيتامين E وجل الصبار",
    desc: "مرطب عميق يرمم حاجز البشرة التالف ويمنع تشكل الندبات العميقة.",
    tone: "sage",
  },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="scroll-mt-28 px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sage/15 px-4 py-1.5 text-xs font-medium text-sage">
            <FlaskConical className="h-3.5 w-3.5" />
            التركيبة العلمية
          </span>
          <h2 className="mt-4 font-cairo text-2xl font-bold text-ink sm:text-3xl">
            مكونات فعّالة، بلا حشو
          </h2>
          <p className="mx-auto mt-3 max-w-md font-tajawal text-sm text-ink/70">
            كل قطرة مدروسة لتعالج الحبوب النشطة وتصفّي أثرها في آنٍ واحد.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {INGREDIENTS.map((ing, i) => (
            <Reveal key={ing.name} delay={i * 0.08}>
              <motion.article
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group h-full rounded-3xl border p-6 transition-all duration-300 ${
                  ing.tone === "amber"
                    ? "border-amber/25 bg-amber/[0.06]"
                    : "border-sage/25 bg-sage/[0.07]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300 ${
                      ing.tone === "amber"
                        ? "bg-amber/15 text-amber"
                        : "bg-sage/15 text-sage"
                    }`}
                  >
                    <ing.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-cairo text-lg font-bold text-ink">
                      {ing.nameAr}
                    </h3>
                    <p className="font-poppins text-xs font-medium text-ink/50">
                      {ing.name}
                    </p>
                  </div>
                </div>
                <p className="mt-4 font-tajawal text-sm leading-relaxed text-ink/75">
                  {ing.desc}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* Trust badges */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/60 px-4 py-2 text-sm font-medium text-ink">
              <BadgeCheck className="h-4 w-4 text-sage" />
              شهادة pH {PRODUCT.ph}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-white/60 px-4 py-2 text-sm font-medium text-ink">
              <MapPin className="h-4 w-4 text-amber" />
              صنع بالمغرب 🇲🇦
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
