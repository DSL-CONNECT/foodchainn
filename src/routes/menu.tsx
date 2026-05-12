import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, UtensilsCrossed } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { CartSheet } from "@/components/CartSheet";
import { MenuItemCard } from "@/components/MenuItemCard";
import { MenuGridSkeleton } from "@/components/MenuSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { CATEGORIES, MENU, type Category } from "@/lib/menu";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Classic Restaurant | FoodChainn" },
      { name: "description", content: "Browse the full Classic Restaurant menu — nshima, grilled meats, wraps, drinks and more." },
      { property: "og:title", content: "Menu — Classic Restaurant" },
      { property: "og:description", content: "Browse the full menu and order in seconds." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<Category>("Local Meals");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const { count } = useCart();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, []);

  // Show skeleton briefly when switching categories for premium feel
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 220);
    return () => clearTimeout(t);
  }, [activeCat]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU.filter((m) => m.category === activeCat).filter(
      (m) => !q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q),
    );
  }, [activeCat, query]);

  return (
    <div className="min-h-screen bg-background pb-32">
      <AppHeader onCart={() => setCartOpen(true)} />

      <section
        className="relative"
        style={{ background: "var(--gradient-cream)" }}
      >
        <div className="mx-auto max-w-5xl px-5 pt-10 pb-8">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--leaf)] font-semibold">Classic Restaurant</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-1">Our Menu</h1>
          <p className="text-base text-muted-foreground mt-3 max-w-md">Tap a category, add what you love.</p>

          <div className="mt-7 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search nshima, fish, wraps..."
              className="w-full h-13 py-3.5 pl-11 pr-4 rounded-full bg-card border border-border focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30 focus:outline-none text-sm placeholder:text-muted-foreground/60 shadow-[var(--shadow-card)]"
            />
          </div>
        </div>
        <div className="divider-soft" />
      </section>

      <main className="mx-auto max-w-5xl px-5">
        <div className="flex gap-2 overflow-x-auto -mx-5 px-5 scrollbar-hide sticky top-20 z-30 bg-background/95 backdrop-blur py-4 border-b border-border/60">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all ${
                activeCat === cat
                  ? "text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)]"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border/60"
              }`}
              style={activeCat === cat ? { background: "var(--gradient-gold)" } : undefined}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-7">
            <MenuGridSkeleton count={6} />
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
            {filtered.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={UtensilsCrossed}
            title="Nothing here yet"
            description={query ? `No matches for "${query}" in this category. Try another search.` : "No items in this category right now."}
          />
        )}
      </main>

      {count > 0 && !cartOpen && (
        <div className="fixed bottom-4 inset-x-0 z-30 px-5">
          <Link
            to="/order"
            className="mx-auto max-w-2xl w-full flex items-center justify-between px-5 py-4 rounded-full text-white font-bold tracking-wide shadow-[var(--shadow-gold)] active:scale-[0.98] transition-transform hover:brightness-110"
            style={{ background: "var(--gradient-terracotta)" }}
          >
            <span className="flex items-center gap-2">
              <span className="h-7 w-7 grid place-items-center rounded-full bg-white/20 text-sm font-bold">{count}</span>
              View Order
            </span>
            <span>Checkout →</span>
          </Link>
        </div>
      )}

      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} onCheckoutHref="/order" />
    </div>
  );
}