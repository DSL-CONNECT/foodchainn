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
    <div className="group bg-card rounded-2xl overflow-hidden border border-border/60 shadow-[var(--shadow-card)] transition-all hover:border-[var(--gold)]/40">
      {item.image && (
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
        </div>
      )}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground leading-tight">{item.name}</h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
        </div>
        {item.variants.length > 1 && (
          <div className="flex gap-1.5">
            {item.variants.map((v, i) => (
              <button
                key={v.label}
                onClick={() => setVariantIdx(i)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  i === variantIdx
                    ? "bg-[var(--gold)] text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold text-[var(--gold)]">
            {variant.price === 0 ? "Free" : formatKwacha(variant.price)}
          </span>
          <button
            onClick={handleAdd}
            className={`h-9 px-3 rounded-full inline-flex items-center gap-1.5 text-sm font-semibold transition-all active:scale-95 ${
              justAdded
                ? "bg-[var(--accent)] text-accent-foreground"
                : "bg-foreground text-background hover:bg-[var(--gold)] hover:text-primary-foreground"
            }`}
          >
            {justAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {justAdded ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}