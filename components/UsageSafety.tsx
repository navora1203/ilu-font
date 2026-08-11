import { Droplet, Hand, Sparkles, AlertTriangle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

interface Step {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    icon: Droplet,
    title: "نظّفي",
    desc: "اغسلي وجهكِ بغسول لطيف وجففيه برفق.",
  },
  {
    icon: Hand,
    title: "طبّقي",
    desc: "ضعي بضع قطرات صباحاً ومساءً على البشرة.",
  },
  {
    icon: Sparkles,
    title: "دلّكي",
    desc: "دلّكي بلطف حتى يتغلغل السيروم بالكامل.",
  },
];

export function UsageSafety() {
  return (
    <section id="usage" className="scroll-mt-28 px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <h2 className="font-cairo text-2xl font-bold text-ink sm:text-3xl">
            طريقة الاستعمال
          </h2>
          <p className="mt-3 font-tajawal text-sm text-ink/70">
            ٣ خطوات بسيطة صباحاً ومساءً.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border border-ink/10 bg-white/60 p-6 text-center transition-all duration-300 hover:scale-[1.02]">
                <span className="absolute right-4 top-4 font-poppins text-3xl font-semibold text-ink/10">
                  {i + 1}
                </span>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber/15 text-amber">
                  <step.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-cairo text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 font-tajawal text-sm text-ink/70">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber/25 bg-amber/[0.06] p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
            <p className="font-tajawal text-sm leading-relaxed text-ink/75">
              يُخزن في مكان بارد وجاف بعيداً عن الضوء المباشر.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
