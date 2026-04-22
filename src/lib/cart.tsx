import { createContext, useContext, useState, useMemo, type ReactNode } from "react";

export type CartLine = {
  key: string;
  itemId: string;
  name: string;
  variantLabel: string;
  price: number;
  qty: number;
  image?: string;
};

type CartCtx = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "qty" | "key">) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  total: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add: CartCtx["add"] = (l) => {
    const key = `${l.itemId}__${l.variantLabel}`;
    setLines((prev) => {
      const existing = prev.find((p) => p.key === key);
      if (existing) return prev.map((p) => (p.key === key ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { ...l, key, qty: 1 }];
    });
  };
  const inc = (key: string) => setLines((p) => p.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)));
  const dec = (key: string) =>
    setLines((p) =>
      p.flatMap((l) => (l.key === key ? (l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []) : [l])),
    );
  const remove = (key: string) => setLines((p) => p.filter((l) => l.key !== key));
  const clear = () => setLines([]);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      add,
      inc,
      dec,
      remove,
      clear,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.price, 0),
    }),
    [lines],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}