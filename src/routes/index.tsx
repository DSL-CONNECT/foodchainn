import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { MapPin, Search, Star } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { MenuItemCard } from "@/components/MenuItemCard";
import { CartSheet } from "@/components/CartSheet";
import { CheckoutScreen } from "@/components/CheckoutScreen";
import { ConfirmationScreen } from "@/components/ConfirmationScreen";
import { CATEGORIES, MENU, type Category } from "@/lib/menu";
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
  component: Index,
});

type Screen = "shop" | "checkout" | "confirmation";

function Index() {
  const [screen, setScreen] = useState<Screen>("shop");
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<Category>("Local Meals");
  const [query, setQuery] = useState("");
  const [orderInfo, setOrderInfo] = useState<{ name: string; phone: string; mode: "pickup" | "delivery"; location?: string } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { count, clear } = useCart();

  const featured = useMemo(() => MENU.filter((m) => m.featured), []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU.filter((m) => m.category === activeCat).filter(
      (m) => !q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q),
    );
  }, [activeCat, query]);

  const scrollToMenu = (cat?: Category) => {
    if (cat) setActiveCat(cat);
    setTimeout(() => menuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  if (screen === "checkout") {
    return (
      <CheckoutScreen
        onBack={() => setScreen("shop")}
        onPlaced={(info) => {
          setOrderInfo(info);
          setScreen("confirmation");
        }}
      />
    );
  }

  if (screen === "confirmation" && orderInfo) {
    return (
      <ConfirmationScreen
        info={orderInfo}
        onDone={() => {
          clear();
          setOrderInfo(null);
          setScreen("shop");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <AppHeader onCart={() => setCartOpen(true)} />

      <main className="mx-auto max-w-2xl px-5">
        {/* Hero */}
        <section className="pt-7 pb-6">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
            <MapPin className="h-3.5 w-3.5 text-[var(--gold)]" />
            <span>Classic Restaurant · Livingstone</span>
            <span className="mx-1">•</span>
            <Star className="h-3.5 w-3.5 fill-[var(--gold)] text-[var(--gold)]" />
            <span>4.8</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.05] tracking-tight">
            What are you <span className="text-[var(--gold)]">eating</span> today?
          </h1>
          <p className="text-sm text-muted-foreground mt-3">
            Authentic local meals, ready in minutes. No signup. Just order.
          </p>

          {/* Search */}
          <div className="mt-5 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search nshima, fish, wraps..."
              className="w-full h-12 pl-11 pr-4 rounded-full bg-card border border-border focus:border-[var(--gold)] focus:outline-none text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </section>

        {/* Featured */}
        <section className="mb-2">
          <div className="flex items-end justify-between mb-3">
            <h2 className="text-lg font-bold">Featured</h2>
            <button onClick={() => scrollToMenu()} className="text-xs text-[var(--gold)] font-semibold">
              See all
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 snap-x snap-mandatory scrollbar-hide">
            {featured.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToMenu(item.category)}
                className="snap-start flex-shrink-0 w-64 text-left group"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-card border border-border/60 shadow-[var(--shadow-card)]">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <p className="text-xs uppercase tracking-wider text-[var(--gold)] font-semibold">{item.category}</p>
                    <p className="font-bold text-lg leading-tight mt-1">{item.name}</p>
                    <p className="text-sm font-semibold mt-1 text-[var(--gold)]">
                      from K{Math.min(...item.variants.map((v) => v.price))}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section ref={menuRef} className="pt-6">
          <h2 className="text-lg font-bold mb-3">Menu</h2>
          <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-3 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCat === cat
                    ? "bg-foreground text-background"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {filtered.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p>No matches in this category.</p>
            </div>
          )}
        </section>

        <footer className="mt-12 pt-8 border-t border-border/60 text-center">
          <p className="text-xs text-muted-foreground">
            Powered by <span className="text-[var(--gold)] font-semibold">FoodChainn</span> · Classic Restaurant, Livingstone
          </p>
        </footer>
      </main>

      {/* Sticky cart bar */}
      {count > 0 && !cartOpen && (
        <div className="fixed bottom-4 inset-x-0 z-30 px-5">
          <button
            onClick={() => setCartOpen(true)}
            className="mx-auto max-w-2xl w-full flex items-center justify-between px-5 py-4 rounded-full text-primary-foreground font-semibold shadow-[var(--shadow-gold)] active:scale-[0.98] transition-transform"
            style={{ background: "var(--gradient-gold)" }}
          >
            <span className="flex items-center gap-2">
              <span className="h-7 w-7 grid place-items-center rounded-full bg-black/20 text-sm">{count}</span>
              View Cart
            </span>
            <span>Checkout →</span>
          </button>
        </div>
      )}

      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setScreen("checkout");
        }}
      />
    </div>
  );
}
