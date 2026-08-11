"use client";

import { useState } from "react";
import { NotificationBar } from "./NotificationBar";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { BuySection } from "./BuySection";
import { Ingredients } from "./Ingredients";
import { UsageSafety } from "./UsageSafety";
import { StickyCTA } from "./StickyCTA";
import { CheckoutFlow } from "./CheckoutFlow";
import { Wordmark } from "./Wordmark";
import { PRODUCT } from "@/lib/brand";

export function Landing() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cartCount, setCartCount] = useState(1);

  const openCheckout = () => setCheckoutOpen(true);

  return (
    <>
      <NotificationBar />
      <Header cartCount={cartCount} onCheckout={openCheckout} />

      <main>
        <Hero onOrder={openCheckout} />
        <BuySection onOrder={openCheckout} />
        <Ingredients />
        <UsageSafety />
      </main>

      <footer className="border-t border-ink/10 px-4 py-10 text-center">
        <Wordmark size="sm" className="mx-auto" />
        <p className="mt-3 font-tajawal text-xs text-ink/50">
          {PRODUCT.nameAr}
        </p>
        <p className="mt-1 text-xs text-ink/40">
          صنع بالمغرب 🇲🇦 · pH {PRODUCT.ph} · الدفع عند الاستلام
        </p>
        <p className="mt-4 text-[11px] text-ink/30">
          © {new Date().getFullYear()} ILU · ilu.ma
        </p>
      </footer>

      <StickyCTA hidden={checkoutOpen} />

      <CheckoutFlow
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onQuantityChange={setCartCount}
      />
    </>
  );
}
