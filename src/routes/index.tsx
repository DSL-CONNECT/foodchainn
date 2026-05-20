import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Check, ShoppingBag, MapPin, Star } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { CartSheet } from "@/components/CartSheet";
import { InstallBanner } from "@/components/InstallBanner";
import { MENU, formatKwacha, type MenuItem } from "@/lib/menu";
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

  const { hero, rest } = useMemo(() => {
    const withImage = MENU.filter((m) => !!m.image);
    const featured = [...withImage.filter((m) => m.featured), ...withImage.filter((m) => !m.featured)];
    const heroItem = withImage.find((m) => m.id === "shallata-platter") ?? featured[0];
    return { hero: heroItem, rest: featured.filter((m) => m.id !== heroItem?.id) };
  }, []);

  return (
    <div className="min-h-screen bg-background pb-32">
      <AppHeader onCart={() => setCartOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 sm:px-5 pt-4 sm:pt-6">
        {/* Location strip */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3 px-1">
          <MapPin className="h-3.5 w-3.5 text-[var(--gold)]" />
          <span className="font-medium">Classic Restaurant · Livingstone</span>
          <span className="mx-1">•</span>
          <Star className="h-3.5 w-3.5 fill-[var(--gold)] text-[var(--gold)]" />
          <span>4.8</span>
        </div>

        {/* Install banner */}
        <div className="mb-4">
          <InstallBanner />
        </div>

        {/* Hero food card */}
        {hero && <HeroFoodCard item={hero} />}

        {/* Food grid */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {rest.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </main>

      {/* Sticky cart bar */}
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
            <span className="inline-flex items-center gap-1.5"><ShoppingBag className="h-4 w-4" /> Checkout →</span>
          </Link>
        </div>
      )}

      <footer className="text-center mt-12" style={{ background: "var(--gradient-leaf)" }}>
        <div className="mx-auto max-w-5xl px-5 py-8">
          <p className="text-xs text-white/90">
            Powered by <span className="text-[var(--gold-soft)] font-semibold">FoodChainn</span> · Classic Restaurant, Livingstone
          </p>
        </div>
      </footer>

      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} onCheckoutHref="/order" />
    </div>
  );
}

function useQuickAdd(item: MenuItem) {
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const variant = item.variants[0];
  const onAdd = () => {
    add({
      itemId: item.id,
      name: item.name,
      variantLabel: variant.label,
      price: variant.price,
      image: item.image,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };
  return { onAdd, justAdded, variant };
}

function HeroFoodCard({ item }: { item: MenuItem }) {
  const { onAdd, justAdded, variant } = useQuickAdd(item);
  return (
    <article
      className="group relative w-full overflow-hidden rounded-3xl border border-border/60 shadow-[var(--shadow-elegant)] aspect-[4/3] sm:aspect-[16/9] bg-[oklch(0.09_0.02_50)]"
    >
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.015_55)]/98 via-[oklch(0.08_0.015_55)]/30 to-transparent" />
      <span
        className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-bold text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)]"
        style={{ background: "var(--gradient-gold)" }}
      >
        House Special
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4">
        <div className="text-white min-w-0">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--gold)] font-semibold">{item.category}</p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight tracking-tight mt-1 line-clamp-2">{item.name}</h1>
          <p className="text-sm sm:text-base text-white/80 mt-1.5 font-semibold">
            from <span className="text-[var(--gold)]">{formatKwacha(variant.price)}</span>
          </p>
        </div>
        <button
          onClick={onAdd}
          aria-label={`Order ${item.name}`}
          className={`shrink-0 h-12 sm:h-13 px-5 sm:px-6 rounded-full inline-flex items-center gap-2 text-sm font-bold tracking-wide transition-all active:scale-95 shadow-[var(--shadow-gold)] ${
            justAdded ? "text-white" : "text-[oklch(0.14_0.012_60)]"
          }`}
          style={
            justAdded
              ? { background: "var(--gradient-leaf)" }
              : { background: "var(--gradient-gold)" }
          }
        >
          {justAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {justAdded ? "Added" : "Order Now"}
        </button>
      </div>
    </article>
  );
}

function FoodCard({ item }: { item: MenuItem }) {
  const { onAdd, justAdded, variant } = useQuickAdd(item);
  return (
    <article
      className="group relative w-full overflow-hidden rounded-3xl border border-border/60 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 aspect-[4/5] sm:aspect-[4/4.2] bg-[oklch(0.09_0.02_50)]"
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.015_55)]/98 via-[oklch(0.08_0.015_55)]/20 to-transparent" />
      {item.featured && (
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-bold text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)]"
          style={{ background: "var(--gradient-gold)" }}
        >
          Featured
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
        <div className="text-white min-w-0">
          <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--gold)]/80 font-semibold mb-0.5">{item.category}</p>
          <h3 className="text-lg sm:text-xl font-bold leading-tight tracking-tight line-clamp-2">{item.name}</h3>
          <p className="text-sm font-semibold mt-1 text-[var(--gold)]">{formatKwacha(variant.price)}</p>
        </div>
        <button
          onClick={onAdd}
          aria-label={`Order ${item.name}`}
          className={`shrink-0 h-11 px-4 rounded-full inline-flex items-center gap-1.5 text-sm font-bold tracking-wide transition-all active:scale-95 shadow-[var(--shadow-gold)] ${
            justAdded ? "text-white" : "text-[oklch(0.14_0.012_60)]"
          }`}
          style={
            justAdded
              ? { background: "var(--gradient-leaf)" }
              : { background: "var(--gradient-gold)" }
          }
        >
          {justAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {justAdded ? "Added" : "Order"}
        </button>
      </div>
    </article>
  );
}
