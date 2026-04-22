import logo from "@/assets/logo.png";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export function AppHeader({ onCart }: { onCart: () => void }) {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-2xl px-5 h-16 flex items-center justify-between">
        <img src={logo} alt="FoodChainn" className="h-9 w-auto object-contain" />
        <button
          onClick={onCart}
          className="relative h-11 w-11 grid place-items-center rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
          aria-label="Open cart"
        >
          <ShoppingBag className="h-5 w-5 text-foreground" />
          {count > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[var(--gold)] text-primary-foreground text-[11px] font-bold grid place-items-center shadow-[var(--shadow-gold)]">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}