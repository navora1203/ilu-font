import { Check, Truck, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { OFFER, PRODUCT } from "@/lib/brand";

const BENEFITS = [
  "يحيد الحبوب النشطة من الجذور",
  "يصفّي البقع الداكنة والندبات",
  "يوحّد لون البشرة ويرمم حاجزها",
];

export function BuySection({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="buy" className="scroll-mt-28 px-4 py-16">
      <div className="mx-auto max-w-xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white/70 p-6 shadow-card backdrop-blur sm:p-8">
            {/* Corner ribbon */}
            <div className="absolute -left-12 top-5 -rotate-45 bg-amber px-12 py-1 text-center font-cairo text-xs font-bold text-cream">
              الأكثر مبيعاً
            </div>

            <div className="flex items-start gap-4">
              <div className="grid h-24 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-amber/25 to-sage/20 text-4xl">
                🧴
              </div>
              <div className="flex-1">
                <h2 className="font-cairo text-xl font-bold text-ink">
                  {PRODUCT.name}
                </h2>
                <p className="mt-1 font-tajawal text-sm text-ink/70">
                  {PRODUCT.nameAr}
                </p>
                <p className="mt-1 text-xs text-ink/50">
                  {PRODUCT.volume} · صنع بالمغرب · pH {PRODUCT.ph}
                </p>
              </div>
            </div>

            <p className="mt-5 font-tajawal text-sm leading-relaxed text-ink/75">
              روتين ليلي مكثف كيحيد الحبوب النشطة ويقضي على البقع الداكنة
              والندبات.
            </p>

            <ul className="mt-5 space-y-2.5">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage/20 text-sage">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-tajawal text-sm text-ink/80">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-end justify-between border-t border-ink/10 pt-5">
              <div>
                <p className="font-poppins text-3xl font-semibold text-ink">
                  {OFFER.singlePrice}
                  <span className="mr-1 font-tajawal text-base font-medium">
                    {OFFER.currency}
                  </span>
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-sage">
                  <Truck className="h-3.5 w-3.5" /> الشحن مجاني
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-sage/15 px-3 py-1 text-xs font-medium text-sage">
                <ShieldCheck className="h-3.5 w-3.5" /> الدفع عند الاستلام
              </span>
            </div>

            <button
              type="button"
              onClick={onOrder}
              className="mt-6 w-full animate-pulse-amber rounded-2xl bg-amber px-6 py-4 font-cairo text-base font-bold text-cream transition-all duration-300 hover:scale-[1.02]"
            >
              اضغطي هنا للطلب والدفع عند الاستلام
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
