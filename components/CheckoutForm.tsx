"use client";

import { useMemo, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type { Lead } from "@/lib/order";
import { clsx } from "@/lib/clsx";

const PHONE_RE = /^(05|06|07)\d{8}$/;

export function CheckoutForm({
  submitting,
  onSubmit,
}: {
  submitting: boolean;
  onSubmit: (lead: Lead) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState({ name: false, phone: false });

  const nameValid = name.trim().length >= 3;
  const phoneValid = useMemo(() => PHONE_RE.test(phone), [phone]);
  const formValid = nameValid && phoneValid;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setTouched({ name: true, phone: true });
        if (formValid && !submitting) onSubmit({ name, phone });
      }}
      noValidate
    >
      {/* Top banner */}
      <div className="rounded-2xl bg-sage/15 px-4 py-3 text-center">
        <p className="font-tajawal text-sm font-medium text-ink">
          أدخلي معلوماتكِ لتأكيد الطلب والشحن المجاني
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {/* Full name */}
        <Field
          id="name"
          label="الاسم الكامل"
          value={name}
          valid={nameValid}
          invalid={touched.name && !nameValid}
          onChange={(v) => setName(v)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
          inputMode="text"
          autoComplete="name"
        />

        {/* Moroccan phone */}
        <Field
          id="phone"
          label="رقم الهاتف"
          value={phone}
          valid={phoneValid}
          invalid={touched.phone && !phoneValid}
          onChange={(v) => setPhone(v.replace(/\D/g, "").slice(0, 10))}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          hint={
            touched.phone && !phoneValid
              ? "رقم غير صحيح — يبدأ بـ 06 أو 07 أو 05 ويتكوّن من 10 أرقام."
              : undefined
          }
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={clsx(
          "mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-cairo text-base font-bold text-cream transition-all duration-300",
          submitting
            ? "cursor-not-allowed bg-amber/70"
            : "animate-pulse-amber bg-amber hover:scale-[1.02]",
        )}
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            جارٍ التأكيد…
          </>
        ) : (
          <>تأكيد الطلب والدفع عند الاستلام 🚚</>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-ink/50">
        بالضغط على الزر، سنتصل بكِ لتأكيد العنوان. لا حاجة للدفع المسبق.
      </p>
    </form>
  );
}

/** A single floating-label input with live validation affordances. */
function Field({
  id,
  label,
  value,
  valid,
  invalid,
  onChange,
  onBlur,
  hint,
  inputMode,
  autoComplete,
  dir,
}: {
  id: string;
  label: string;
  value: string;
  valid: boolean;
  invalid: boolean;
  onChange: (v: string) => void;
  onBlur: () => void;
  hint?: string;
  inputMode?: "text" | "tel";
  autoComplete?: string;
  dir?: "ltr" | "rtl";
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div>
      <div
        className={clsx(
          "relative rounded-2xl border bg-white/70 transition-colors duration-200",
          invalid
            ? "border-[#c64034]"
            : valid && value.length > 0
              ? "border-sage"
              : "border-ink/15",
        )}
      >
        <label
          htmlFor={id}
          className={clsx(
            "pointer-events-none absolute right-4 font-tajawal transition-all duration-200",
            floated
              ? "top-1.5 text-xs text-ink/50"
              : "top-1/2 -translate-y-1/2 text-base text-ink/50",
          )}
        >
          {label}
        </label>
        <input
          id={id}
          value={value}
          dir={dir}
          inputMode={inputMode}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur();
          }}
          className={clsx(
            "w-full bg-transparent px-4 pb-2.5 pt-6 font-tajawal text-ink outline-none",
            valid && value.length > 0 && "pl-12",
          )}
        />
        {valid && value.length > 0 && (
          <span className="absolute left-4 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-sage text-cream">
            <Check className="h-4 w-4" />
          </span>
        )}
      </div>
      {hint && <p className="mt-1.5 px-1 text-xs text-[#c64034]">{hint}</p>}
    </div>
  );
}
