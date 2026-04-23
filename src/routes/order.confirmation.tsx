import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Clock, ChefHat, PackageCheck } from "lucide-react";
import { z } from "zod";
import { AppHeader } from "@/components/AppHeader";
import logoBg from "@/assets/logo-bg.png";

const search = z.object({
  id: z.string().optional(),
  eta: z.coerce.number().default(20),
  name: z.string().default("there"),
  phone: z.string().default(""),
  mode: z.enum(["pickup", "delivery"]).default("pickup"),
});

export const Route = createFileRoute("/order/confirmation")({
  validateSearch: (s) => search.parse(s),
  head: () => ({
    meta: [
      { title: "Order confirmed — FoodChainn" },
      { name: "description", content: "Your order is being prepared by Classic Restaurant." },
    ],
  }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { eta, name, phone, mode } = Route.useSearch();
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 3000);
    const t2 = setTimeout(() => setStage(2), 8000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const steps = [
    { icon: Check, label: "Order Received", desc: "Sent to Classic Restaurant" },
    { icon: ChefHat, label: "Preparing", desc: "Chef is on it" },
    { icon: PackageCheck, label: mode === "pickup" ? "Ready for Pickup" : "Out for Delivery", desc: mode === "pickup" ? "Come collect" : "On the way" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-2xl px-5 py-10">
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 h-20 w-20 rounded-full grid place-items-center shadow-[var(--shadow-gold)]" style={{ background: "var(--gradient-gold)" }}>
            <Check className="h-10 w-10 text-primary-foreground" strokeWidth={3} />
          </div>
          <h1 className="text-3xl font-bold">Order Confirmed</h1>
          <p className="text-muted-foreground mt-2">Thanks {name.split(" ")[0]}, your food is being prepared.</p>
        </div>

        <div className="bg-card rounded-3xl p-6 border border-border shadow-[var(--shadow-card)] mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-full bg-[var(--gold)]/15 grid place-items-center">
              <Clock className="h-6 w-6 text-[var(--gold)]" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Estimated Time</p>
              <p className="text-2xl font-bold">{eta} mins</p>
            </div>
          </div>

          <div className="space-y-1">
            {steps.map((s, i) => {
              const active = i <= stage;
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-4 py-3">
                  <div className={`h-10 w-10 rounded-full grid place-items-center transition-all ${active ? "bg-[var(--gold)] text-primary-foreground shadow-[var(--shadow-gold)]" : "bg-secondary text-muted-foreground"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                  {i === stage && <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />}
                </div>
              );
            })}
          </div>
        </div>

        {phone && (
          <div className="bg-card rounded-2xl p-5 border border-border mb-6 shadow-[var(--shadow-card)]">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Updates sent to</p>
            <p className="font-semibold">{phone}</p>
            <p className="text-xs text-muted-foreground mt-1">via SMS & WhatsApp</p>
          </div>
        )}

        <img src={logoBg} alt="FoodChainn × Classic Restaurant" className="w-full rounded-2xl mb-6" />

        <Link
          to="/menu"
          className="block text-center w-full py-4 rounded-full font-semibold bg-secondary text-foreground hover:bg-muted transition-colors"
        >
          Order Something Else
        </Link>
      </main>
    </div>
  );
}