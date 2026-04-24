import logoBg from "@/assets/logo-bg.png";
import { Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { MobileNav } from "@/components/MobileNav";

export function AppHeader({ onCart }: { onCart?: () => void }) {
  const { count } = useCart();
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b shadow-md"
        style={{ background: "var(--header)", color: "var(--header-foreground)" }}
      >
        <div className="mx-auto max-w-5xl px-4 h-20 flex items-center justify-between">
          <Link to="/" aria-label="FoodChainn home" className="flex items-center">
            <img src={logoBg} alt="FoodChainn" className="h-14 w-auto object-contain -my-2" />
          </Link>

          <div className="flex items-center gap-2">
            {onCart && (
              <button
                onClick={onCart}
                className="relative h-11 w-11 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 ring-1 ring-white/15 transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-5 w-5 text-white" />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[var(--gold)] text-[oklch(0.14_0.012_60)] text-[11px] font-bold grid place-items-center shadow-[var(--shadow-gold)]">
                    {count}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={() => setNavOpen(true)}
              className="h-11 w-11 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 ring-1 ring-white/15 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={navOpen} onClose={() => setNavOpen(false)} />
    </>
  );
}