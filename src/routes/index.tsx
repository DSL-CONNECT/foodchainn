import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Star, ArrowRight, Clock, Phone, Truck } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { CartSheet } from "@/components/CartSheet";
import { MENU } from "@/lib/menu";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FoodChainn — Classic Restaurant | Order in Livingstone" },
      { name: "description", content: "Order nshima, grilled meats, wraps and more from Classic Restaurant. Fast, no signup. Powered by FoodChainn." },
      { property: "og:title", content: "FoodChainn — Classic Restaurant" },
      { property: "og:description", content: "The easiest way to get food in Livingstone." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const { count } = useCart();
  const featured = useMemo(() => MENU.filter((m) => m.featured), []);

  return (
    <div className="min-h-screen bg-background pb-24">
      <AppHeader onCart={() => setCartOpen(true)} />

      <main>
        {/* Hero — cream fill matching logo background */}
        <section
          className="relative"
          style={{ background: "var(--gradient-cream)" }}
        >
         <div className="mx-auto max-w-5xl px-5 pt-10 pb-12">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
            <MapPin className="h-3.5 w-3.5 text-[var(--gold)]" />
            <span>Classic Restaurant · Livingstone</span>
            <span className="mx-1">•</span>
            <Star className="h-3.5 w-3.5 fill-[var(--gold)] text-[var(--gold)]" />
            <span>4.8</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] tracking-tight max-w-3xl">
            What are you <span className="text-[var(--gold)]">eating</span> today?
          </h1>
          <p className="text-base text-muted-foreground mt-4 max-w-xl">
            Authentic local meals, ready in minutes. The easiest way to get food in Livingstone.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white font-bold tracking-wide shadow-[var(--shadow-gold)] active:scale-[0.98] transition hover:brightness-110"
              style={{ background: "var(--gradient-terracotta)" }}
            >
              See the Menu <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-card border border-[var(--gold)]/40 font-semibold hover:bg-secondary hover:border-[var(--gold)]/70 transition"
            >
              Your Order {count > 0 && <span className="ml-1 px-2 py-0.5 rounded-full bg-[var(--gold)] text-[oklch(0.14_0.012_60)] text-xs font-bold">{count}</span>}
            </Link>
          </div>
         </div>
         <div className="divider-soft" />
        </section>

        {/* Highlights — white band */}
        <section className="bg-card relative">
         <div className="mx-auto max-w-5xl px-5 py-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Clock, t: "Ready in ~20 min", d: "Fresh, fast, no waiting around." },
            { icon: Truck, t: "Pickup or delivery", d: "Anywhere in Livingstone." },
            { icon: Phone, t: "SMS updates", d: "We'll keep you posted." },
          ].map((h) => (
            <div key={h.t} className="bg-secondary/60 border border-border/60 rounded-2xl p-5">
              <div className="h-9 w-9 grid place-items-center rounded-full bg-[var(--gold)]/15">
                <h.icon className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <p className="font-semibold mt-3">{h.t}</p>
              <p className="text-xs text-muted-foreground mt-1">{h.d}</p>
            </div>
          ))}
         </div>
         <div className="divider-gold" />
        </section>

        {/* Featured — cream fill */}
        <section style={{ background: "var(--cream)" }} className="relative">
         <div className="mx-auto max-w-5xl px-5 py-12">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--leaf)] font-semibold">Today's picks</p>
              <h2 className="text-2xl font-bold mt-1">Featured today</h2>
            </div>
            <Link to="/menu" className="text-xs text-[var(--gold)] font-semibold">See full menu →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {featured.map((item) => (
              <Link
                key={item.id}
                to="/menu"
                className="text-left group"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-card border border-border/60 shadow-[var(--shadow-card)]">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.005_60)]/90 via-[oklch(0.16_0.005_60)]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <p className="text-[10px] uppercase tracking-wider text-[var(--gold)] font-semibold">{item.category}</p>
                    <p className="font-bold text-sm leading-tight mt-1">{item.name}</p>
                    <p className="text-xs font-semibold mt-1 text-[var(--gold)]">
                      from K{Math.min(...item.variants.map((v) => v.price))}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
         </div>
         <div className="divider-soft" />
        </section>

        {/* Footer — leaf-tinted dark band for contrast */}
        <footer className="text-center" style={{ background: "var(--gradient-leaf)" }}>
         <div className="mx-auto max-w-5xl px-5 py-10">
          <p className="text-xs text-white/90">
            Powered by <span className="text-[var(--gold-soft)] font-semibold">FoodChainn</span> · Classic Restaurant, Livingstone
          </p>
         </div>
        </footer>
      </main>

      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckoutHref="/order"
      />
    </div>
  );
}
