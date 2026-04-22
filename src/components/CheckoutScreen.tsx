import { useState } from "react";
import { ArrowLeft, Store, Bike } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatKwacha } from "@/lib/menu";

export function CheckoutScreen({
  onBack,
  onPlaced,
}: {
  onBack: () => void;
  onPlaced: (info: { name: string; phone: string; mode: "pickup" | "delivery"; location?: string }) => void;
}) {
  const { total } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [location, setLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const valid = name.trim().length >= 2 && /^[0-9+\s-]{9,}$/.test(phone.trim());

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    setSubmitting(true);
    setTimeout(() => onPlaced({ name: name.trim(), phone: phone.trim(), mode, location: location.trim() || undefined }), 600);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60">
        <div className="mx-auto max-w-2xl px-5 h-16 flex items-center gap-3">
          <button onClick={onBack} className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold">Almost There</h1>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-6">
        <p className="text-sm text-muted-foreground mb-6">No account, no hassle. Just your name and number.</p>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Your Name</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mwila"
              className="mt-2 w-full h-13 px-4 py-3.5 rounded-2xl bg-card border border-border focus:border-[var(--gold)] focus:outline-none text-foreground placeholder:text-muted-foreground/60"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+260 9XX XXX XXX"
              inputMode="tel"
              className="mt-2 w-full h-13 px-4 py-3.5 rounded-2xl bg-card border border-border focus:border-[var(--gold)] focus:outline-none text-foreground placeholder:text-muted-foreground/60"
            />
            <p className="text-[11px] text-muted-foreground mt-1.5">We'll send updates via SMS / WhatsApp.</p>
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
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Delivery Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Area / landmark"
                className="mt-2 w-full h-13 px-4 py-3.5 rounded-2xl bg-card border border-border focus:border-[var(--gold)] focus:outline-none"
              />
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-muted-foreground">Total</span>
            <span className="text-2xl font-bold text-[var(--gold)]">{formatKwacha(total)}</span>
          </div>

          <button
            type="submit"
            disabled={!valid || submitting}
            className="w-full py-4 rounded-full font-semibold text-primary-foreground transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[var(--shadow-gold)]"
            style={{ background: "var(--gradient-gold)" }}
          >
            {submitting ? "Sending to kitchen..." : "Confirm Order"}
          </button>
        </form>
      </main>
    </div>
  );
}