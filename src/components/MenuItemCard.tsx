import { Plus, Check } from "lucide-react";
import { useState } from "react";
import type { MenuItem } from "@/lib/menu";
import { formatKwacha } from "@/lib/menu";
import { useCart } from "@/lib/cart";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const variant = item.variants[variantIdx];

  const handleAdd = () => {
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

  return (
    <article className="group bg-card rounded-3xl overflow-hidden border border-border/60 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)]/40 hover:shadow-[var(--shadow-elegant)] flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[oklch(0.09_0.02_50)]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-4xl text-muted-foreground/40">🍽️</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.015_55)]/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {item.featured && (
            <span
              className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-bold text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)]"
              style={{ background: "var(--gradient-gold)" }}
            >
              Featured
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.12em] font-semibold text-white/80 bg-black/40 backdrop-blur-sm border border-white/10">
            {item.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-4">
        <header className="space-y-1.5">
          <h3 className="text-base font-bold text-foreground leading-snug tracking-tight line-clamp-1">
            {item.name}
          </h3>
          <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-3">
            {item.description}
          </p>
        </header>

        {item.variants.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {item.variants.map((v, i) => (
              <button
                key={v.label}
                onClick={() => setVariantIdx(i)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-all ${
                  i === variantIdx
                    ? "bg-[var(--gold)] text-[oklch(0.14_0.012_60)] shadow-[var(--shadow-gold)]"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-border/50 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70 font-semibold">Price</span>
            <span className="text-xl font-bold text-[var(--gold)] tabular-nums leading-tight">
              {variant.price === 0 ? "Free" : formatKwacha(variant.price)}
            </span>
          </div>
          <button
            onClick={handleAdd}
            aria-label={`Add ${item.name} to cart`}
            className={`h-11 px-5 rounded-full inline-flex items-center gap-1.5 text-sm font-bold tracking-wide transition-all active:scale-95 shadow-[var(--shadow-card)] ${
              justAdded
                ? "text-white"
                : "text-[oklch(0.14_0.012_60)] hover:shadow-[var(--shadow-gold)]"
            }`}
            style={
              justAdded
                ? { background: "var(--gradient-leaf)" }
                : { background: "var(--gradient-gold)" }
            }
          >
            {justAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {justAdded ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}