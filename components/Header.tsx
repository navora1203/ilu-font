"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X, ChevronLeft } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { OFFER, PRODUCT } from "@/lib/brand";
import { clsx } from "@/lib/clsx";

const NAV_LINKS = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#ingredients", label: "المكونات" },
  { href: "#usage", label: "طريقة الاستعمال" },
  { href: "#buy", label: "اطلبي الآن" },
];

export function Header({
  cartCount,
  onCheckout,
}: {
  cartCount: number;
  onCheckout: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        dir="ltr"
        className={clsx(
          "sticky top-[36px] z-40 transition-all duration-300",
          scrolled
            ? "bg-cream/70 shadow-soft backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* Left: round menu drawer trigger */}
          <button
            type="button"
            aria-label="القائمة"
            onClick={() => setMenuOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-cream/60 text-ink backdrop-blur transition-all duration-300 hover:scale-[1.05] hover:bg-cream"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Center: branded wordmark */}
          <a href="#hero" aria-label="ILU">
            <Wordmark size="sm" />
          </a>

          {/* Right: cart drawer icon with pulsing amber badge */}
          <button
            type="button"
            aria-label="السلة"
            onClick={() => setCartOpen(true)}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-cream/60 text-ink backdrop-blur transition-all duration-300 hover:scale-[1.05] hover:bg-cream"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 animate-pulse-amber place-items-center rounded-full bg-amber text-[10px] font-bold text-cream">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Menu drawer */}
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} side="right">
        <div className="flex items-center justify-between">
          <Wordmark size="sm" className="items-start" />
          <button
            type="button"
            aria-label="إغلاق"
            onClick={() => setMenuOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-full text-ink/70 hover:bg-ink/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-2xl px-4 py-3 font-tajawal text-lg text-ink transition-colors hover:bg-sage/15"
            >
              <span>{link.label}</span>
              <ChevronLeft className="h-5 w-5 text-amber" />
            </a>
          ))}
        </nav>
        <p className="mt-auto pt-8 text-center text-xs text-ink/50">
          صنع بالمغرب 🇲🇦 · pH {PRODUCT.ph}
        </p>
      </Drawer>

      {/* Cart drawer */}
      <Drawer open={cartOpen} onClose={() => setCartOpen(false)} side="left">
        <div className="flex items-center justify-between">
          <h3 className="font-cairo text-lg font-bold text-ink">سلة الطلب</h3>
          <button
            type="button"
            aria-label="إغلاق"
            onClick={() => setCartOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-full text-ink/70 hover:bg-ink/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-ink/10 bg-cream p-3">
          <div className="grid h-16 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-amber/25 to-sage/20 text-2xl">
            🧴
          </div>
          <div className="flex-1">
            <p className="font-tajawal text-sm font-medium text-ink">
              {PRODUCT.nameAr}
            </p>
            <p className="text-xs text-ink/60">
              {PRODUCT.name} · {PRODUCT.volume}
            </p>
          </div>
          <span className="font-poppins text-sm font-semibold text-ink">
            {OFFER.singlePrice}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-ink/70">الشحن</span>
          <span className="font-medium text-sage">مجاني</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="font-tajawal text-ink/70">المجموع</span>
          <span className="font-poppins text-lg font-semibold text-ink">
            {OFFER.singlePrice} {OFFER.currency}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setCartOpen(false);
            onCheckout();
          }}
          className="mt-6 w-full animate-pulse-amber rounded-2xl bg-amber px-5 py-4 font-cairo text-base font-bold text-cream transition-all duration-300 hover:scale-[1.02]"
        >
          تأكيد الطلب والدفع عند الاستلام 🚚
        </button>
      </Drawer>
    </>
  );
}

/** Slide-in drawer panel with a dimmed backdrop. */
function Drawer({
  open,
  onClose,
  side,
  children,
}: {
  open: boolean;
  onClose: () => void;
  side: "left" | "right";
  children: React.ReactNode;
}) {
  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          dir="rtl"
        >
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            className={clsx(
              "absolute top-0 flex h-full w-[86%] max-w-sm flex-col bg-cream p-6 shadow-soft",
              side === "left" ? "left-0" : "right-0",
            )}
            initial={{ x: side === "left" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: side === "left" ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
