import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { AppHeader } from "@/components/AppHeader";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, Save, Receipt } from "lucide-react";
import { formatKwacha } from "@/lib/menu";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [{ title: "Profile — FoodChainn" }, { name: "description", content: "Manage your details and view past orders." }],
  }),
  component: ProfilePage,
});

type Order = {
  id: string;
  customer_name: string;
  total: number;
  status: string;
  mode: string;
  created_at: string;
  items: Array<{ name: string; variant: string; qty: number; price: number }>;
};

const schema = z.object({
  full_name: z.string().trim().min(2, "Name too short").max(80),
  phone: z.string().trim().regex(/^[0-9+\s-]{9,20}$/, "Invalid phone"),
  address: z.string().trim().max(200).optional().or(z.literal("")),
});

function ProfilePage() {
  const { user, profile, loading, refreshProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [saving, setSaving] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name ?? "");
      setPhone(profile.phone ?? "");
      setAddress(profile.address ?? "");
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("orders")
      .select("id, customer_name, total, status, mode, created_at, items")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => setOrders((data as any) ?? []));
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const parsed = schema.safeParse({ full_name: fullName, phone, address });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);

    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: parsed.data.full_name,
        phone: parsed.data.phone,
        address: parsed.data.address || null,
      })
      .eq("id", user.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
    refreshProfile();
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full grid place-items-center text-primary-foreground text-2xl font-bold shadow-[var(--shadow-gold)]" style={{ background: "var(--gradient-gold)" }}>
            {(fullName || user.email || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{fullName || "Your profile"}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <form onSubmit={save} className="mt-8 space-y-4 bg-card border border-border rounded-3xl p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-lg font-bold">Your details</h2>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Full name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-2 w-full h-12 px-4 rounded-2xl bg-background border border-border focus:border-[var(--gold)] focus:outline-none" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+260 9XX XXX XXX" className="mt-2 w-full h-12 px-4 rounded-2xl bg-background border border-border focus:border-[var(--gold)] focus:outline-none" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Default delivery address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Area, street or landmark" className="mt-2 w-full h-12 px-4 rounded-2xl bg-background border border-border focus:border-[var(--gold)] focus:outline-none" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-primary-foreground shadow-[var(--shadow-gold)] disabled:opacity-50" style={{ background: "var(--gradient-gold)" }}>
              <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              onClick={async () => { await signOut(); navigate({ to: "/" }); }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold bg-secondary hover:bg-muted"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </form>

        <section className="mt-10">
          <h2 className="text-lg font-bold flex items-center gap-2"><Receipt className="h-5 w-5 text-[var(--gold)]" /> Order history</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground mt-3">
              No orders yet. <Link to="/menu" className="text-[var(--gold)] font-semibold">Browse the menu →</Link>
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="bg-card rounded-2xl p-4 border border-border shadow-[var(--shadow-card)]">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString()}</p>
                      <p className="font-semibold mt-1 capitalize">{o.mode} · <span className="text-muted-foreground capitalize">{o.status}</span></p>
                    </div>
                    <p className="font-bold text-[var(--gold)]">{formatKwacha(Number(o.total))}</p>
                  </div>
                  <ul className="mt-2 text-sm text-muted-foreground">
                    {o.items?.slice(0, 4).map((it, i) => (
                      <li key={i}>{it.qty}× {it.name} <span className="text-xs">({it.variant})</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}