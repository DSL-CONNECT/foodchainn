import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { formatKwacha } from "@/lib/menu";
import { EmptyState } from "@/components/EmptyState";

type Props = {
  open: boolean;
  onClose: () => void;
} & ({ onCheckout: () => void; onCheckoutHref?: undefined } | { onCheckoutHref: "/order"; onCheckout?: undefined });

export function CartSheet({ open, onClose, onCheckout, onCheckoutHref }: Props) {
  const { lines, inc, dec, remove, total, count } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-background border-l border-border shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="text-xl font-bold">Your Order</h2>
            <p className="text-xs text-muted-foreground">{count} item{count === 1 ? "" : "s"}</p>
          </div>
          <button onClick={onClose} className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {lines.length === 0 && (
            <div className="h-full grid place-items-center">
              <EmptyState
                icon={ShoppingBag}
                title="Your cart is empty"
                description="Browse the menu and add something delicious to get started."
                action={
                  <Link
                    to="/menu"
                    onClick={onClose}
                    className="px-6 py-3 rounded-full font-semibold text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)] active:scale-95 transition"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    Browse menu
                  </Link>
                }
              />
            </div>
          )}
          {lines.map((l) => (
            <div key={l.key} className="flex gap-3 bg-card rounded-2xl p-3 border border-border/60">
              {l.image ? (
                <div className="shrink-0 h-16 w-16 rounded-xl overflow-hidden bg-[oklch(0.09_0.02_50)]">
                  <img src={l.image} alt={l.name} className="h-full w-full object-contain" />
                </div>
              ) : (
                <div className="shrink-0 h-16 w-16 rounded-xl bg-secondary grid place-items-center text-2xl">🍴</div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{l.name}</p>
                    <p className="text-xs text-muted-foreground">{l.variantLabel}</p>
                  </div>
                  <button onClick={() => remove(l.key)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1 bg-secondary rounded-full p-1">
                    <button onClick={() => dec(l.key)} className="h-7 w-7 grid place-items-center rounded-full hover:bg-background">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">{l.qty}</span>
                    <button onClick={() => inc(l.key)} className="h-7 w-7 grid place-items-center rounded-full hover:bg-background">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-bold text-[var(--gold)]">{formatKwacha(l.price * l.qty)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {lines.length > 0 && (
          <div className="p-5 border-t border-border space-y-3 bg-card/50">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total</span>
              <span className="text-2xl font-bold text-[var(--gold)]">{formatKwacha(total)}</span>
            </div>
            {onCheckoutHref ? (
              <Link
                to={onCheckoutHref}
                onClick={onClose}
                className="w-full block text-center h-13 py-3.5 rounded-full font-bold tracking-wide text-[oklch(0.14_0.012_60)] transition-transform active:scale-[0.98] shadow-[var(--shadow-gold)] hover:brightness-105"
                style={{ background: "var(--gradient-gold)" }}
              >
                Place Order
              </Link>
            ) : (
              <button
                onClick={onCheckout}
                className="w-full h-13 py-3.5 rounded-full font-bold tracking-wide text-[oklch(0.14_0.012_60)] transition-transform active:scale-[0.98] shadow-[var(--shadow-gold)] hover:brightness-105"
                style={{ background: "var(--gradient-gold)" }}
              >
                Place Order
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}