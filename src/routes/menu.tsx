import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { CartSheet } from "@/components/CartSheet";
import { MenuItemCard } from "@/components/MenuItemCard";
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
  const { count } = useCart();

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
        className="border-b border-[var(--cream-deep)]"
        style={{ background: "var(--gradient-cream)" }}
      >
        <div className="mx-auto max-w-5xl px-5 pt-8 pb-6">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--leaf)] font-semibold">Classic Restaurant</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Our Menu</h1>
          <p className="text-sm text-muted-foreground mt-2">Tap a category, add what you love.</p>

          <div className="mt-5 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search nshima, fish, wraps..."
              className="w-full h-12 pl-11 pr-4 rounded-full bg-card border border-border focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30 focus:outline-none text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-5">
        <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-3 scrollbar-hide sticky top-16 z-30 bg-background/95 backdrop-blur py-3 border-b border-border/60">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCat === cat
                  ? "bg-[var(--gold)] text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          {filtered.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">No matches in this category.</div>
        )}
      </main>

      {count > 0 && !cartOpen && (
        <div className="fixed bottom-4 inset-x-0 z-30 px-5">
          <Link
            to="/order"
            className="mx-auto max-w-2xl w-full flex items-center justify-between px-5 py-4 rounded-full text-primary-foreground font-semibold shadow-[var(--shadow-gold)] active:scale-[0.98] transition-transform"
            style={{ background: "var(--gradient-gold)" }}
          >
            <span className="flex items-center gap-2">
              <span className="h-7 w-7 grid place-items-center rounded-full bg-black/20 text-sm">{count}</span>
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