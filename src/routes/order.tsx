import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Store, Bike, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { useCart } from "@/lib/cart";
import { formatKwacha } from "@/lib/menu";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Your Order — FoodChainn" },
      { name: "description", content: "Review your order and place it in seconds. No signup required." },
      { property: "og:title", content: "Your Order — FoodChainn" },
      { property: "og:description", content: "Review and place your Classic Restaurant order." },
    ],
  }),
  component: OrderPage,
});

function OrderPage() {
  const { lines, inc, dec, remove, total, count, clear } = useCart();
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (profile) {
      if (profile.full_name) setName(profile.full_name);
      if (profile.phone) setPhone(profile.phone);
      if (profile.address) setAddress(profile.address);
    }
  }, [profile]);

  const valid = name.trim().length >= 2 && /^[0-9+\s-]{9,}$/.test(phone.trim()) && (mode === "pickup" || address.trim().length > 2);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || count === 0) return;
    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("orders")
        .insert({
          user_id: user?.id ?? null,
          customer_name: name.trim(),
          phone: phone.trim(),
          mode,
          address: mode === "delivery" ? address.trim() : null,
          items: lines.map((l) => ({
            name: l.name,
            variant: l.variantLabel,
            qty: l.qty,
            price: l.price,
          })),
          total,
        })
        .select("id, eta_minutes")
        .single();

      if (error) throw error;
      toast.success("Order sent to the kitchen!");
      clear();
      navigate({ to: "/order/confirmation", search: { id: data.id, eta: data.eta_minutes, name: name.trim(), phone: phone.trim(), mode } });
    } catch (err) {
      toast.error("Could not place order. Please try again.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (count === 0) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <main className="mx-auto max-w-md px-5 py-16">
          <EmptyState
            icon={ShoppingBag}
            title="Your order is empty"
            description="Add a few delicious things from the menu to get started."
            action={
              <Link
                to="/menu"
                className="px-6 py-3 rounded-full font-semibold text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)] active:scale-95 transition"
                style={{ background: "var(--gradient-gold)" }}
              >
                Browse the menu
              </Link>
            }
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Order</h1>
        <p className="text-muted-foreground text-sm mt-1">Review, then send it to the kitchen.</p>

        {!user && (
          <div className="mt-6 p-4 rounded-2xl bg-card border border-border/60 flex items-center justify-between gap-3">
            <p className="text-sm">
              <span className="text-muted-foreground">Have an account?</span>{" "}
              <Link to="/login" className="font-semibold text-[var(--gold)]">Log in</Link> to autofill.
            </p>
          </div>
        )}

        <section className="mt-6 space-y-3">
          {lines.map((l) => (
            <div key={l.key} className="flex gap-3 bg-card rounded-2xl p-3 border border-border/60">
              {l.image ? (
                <div className="shrink-0 h-20 w-20 rounded-xl overflow-hidden bg-[oklch(0.09_0.02_50)]">
                  <img src={l.image} alt={l.name} className="h-full w-full object-contain" />
                </div>
              ) : (
                <div className="shrink-0 h-20 w-20 rounded-xl bg-secondary grid place-items-center text-2xl">🍴</div>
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
        </section>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <h2 className="text-lg font-bold">Your details</h2>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mwila"
              className="mt-2 w-full h-12 px-4 rounded-2xl bg-card border border-border focus:border-[var(--gold)] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+260 9XX XXX XXX"
              inputMode="tel"
              className="mt-2 w-full h-12 px-4 rounded-2xl bg-card border border-border focus:border-[var(--gold)] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">How would you like it?</label>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode("pickup")}
                className={`p-4 rounded-2xl border text-left transition-all ${mode === "pickup" ? "border-[var(--gold)] bg-card shadow-[var(--shadow-gold)]" : "border-border bg-card/50"}`}
              >
                <Store className="h-5 w-5 text-[var(--gold)]" />
                <p className="font-semibold mt-2">Pickup</p>
                <p className="text-xs text-muted-foreground">Classic Restaurant</p>
              </button>
              <button
                type="button"
                onClick={() => setMode("delivery")}
                className={`p-4 rounded-2xl border text-left transition-all ${mode === "delivery" ? "border-[var(--gold)] bg-card shadow-[var(--shadow-gold)]" : "border-border bg-card/50"}`}
              >
                <Bike className="h-5 w-5 text-[var(--gold)]" />
                <p className="font-semibold mt-2">Delivery</p>
                <p className="text-xs text-muted-foreground">Within Livingstone</p>
              </button>
            </div>
          </div>
          {mode === "delivery" && (
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Address / Landmark</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Area, street or landmark"
                className="mt-2 w-full h-12 px-4 rounded-2xl bg-card border border-border focus:border-[var(--gold)] focus:outline-none"
              />
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-border/60">
            <span className="text-muted-foreground">Total</span>
            <span className="text-2xl font-bold text-[var(--gold)]">{formatKwacha(total)}</span>
          </div>

          <button
            type="submit"
            disabled={!valid || submitting}
            className="w-full py-4 rounded-full font-bold tracking-wide text-[oklch(0.14_0.012_60)] transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[var(--shadow-gold)] hover:brightness-105"
            style={{ background: "var(--gradient-terracotta)", color: "white" }}
          >
            {submitting ? "Sending to kitchen..." : "Place Order"}
          </button>
        </form>
      </main>
    </div>
  );
}