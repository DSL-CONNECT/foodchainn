import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Mail, MessageCircle } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Classic Restaurant | FoodChainn" },
      { name: "description", content: "Get in touch with Classic Restaurant in Livingstone — call, WhatsApp, email or visit us." },
      { property: "og:title", content: "Contact — Classic Restaurant" },
      { property: "og:description", content: "Find us in Livingstone or reach out by phone, WhatsApp or email." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <section
        className="border-b border-[var(--cream-deep)]"
        style={{ background: "var(--gradient-cream)" }}
      >
        <div className="mx-auto max-w-3xl px-5 py-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--leaf)] font-semibold">Say hello</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-1">Get in touch</h1>
          <p className="text-muted-foreground mt-2">We'd love to hear from you. Order, ask, or just say hi.</p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a href="tel:+260000000000" className="p-5 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition shadow-[var(--shadow-card)]">
            <div className="h-9 w-9 grid place-items-center rounded-full bg-[var(--gold)]/15"><Phone className="h-5 w-5 text-[var(--gold)]" /></div>
            <p className="font-semibold mt-3">Call us</p>
            <p className="text-sm text-muted-foreground">+260 000 000 000</p>
          </a>
          <a href="https://wa.me/260000000000" className="p-5 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition shadow-[var(--shadow-card)]">
            <div className="h-9 w-9 grid place-items-center rounded-full bg-[var(--leaf)]/15"><MessageCircle className="h-5 w-5 text-[var(--leaf)]" /></div>
            <p className="font-semibold mt-3">WhatsApp</p>
            <p className="text-sm text-muted-foreground">Quick replies, all day</p>
          </a>
          <a href="mailto:hello@foodchainn.com" className="p-5 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition shadow-[var(--shadow-card)]">
            <div className="h-9 w-9 grid place-items-center rounded-full bg-[var(--gold)]/15"><Mail className="h-5 w-5 text-[var(--gold)]" /></div>
            <p className="font-semibold mt-3">Email</p>
            <p className="text-sm text-muted-foreground">hello@foodchainn.com</p>
          </a>
          <div className="p-5 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)]">
            <div className="h-9 w-9 grid place-items-center rounded-full bg-[var(--leaf)]/15"><Clock className="h-5 w-5 text-[var(--leaf)]" /></div>
            <p className="font-semibold mt-3">Open hours</p>
            <p className="text-sm text-muted-foreground">Mon–Sun · 09:00 – 22:00</p>
          </div>
        </div>

        <div className="mt-6 p-5 rounded-2xl border border-[var(--cream-deep)] shadow-[var(--shadow-card)] flex items-start gap-3" style={{ background: "var(--cream)" }}>
          <MapPin className="h-5 w-5 text-[var(--gold)] mt-0.5" />
          <div>
            <p className="font-semibold">Classic Restaurant</p>
            <p className="text-sm text-muted-foreground">Livingstone, Zambia</p>
          </div>
        </div>
      </main>

      <footer className="text-center" style={{ background: "var(--gradient-leaf)" }}>
        <div className="mx-auto max-w-3xl px-5 py-8">
          <p className="text-xs text-white/90">
            Powered by <span className="text-[var(--gold-soft)] font-semibold">FoodChainn</span>
          </p>
        </div>
      </footer>
    </div>
  );
}