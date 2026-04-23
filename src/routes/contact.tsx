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
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Get in touch</h1>
        <p className="text-muted-foreground mt-2">We'd love to hear from you. Order, ask, or just say hi.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a href="tel:+260000000000" className="p-5 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition shadow-[var(--shadow-card)]">
            <Phone className="h-5 w-5 text-[var(--gold)]" />
            <p className="font-semibold mt-3">Call us</p>
            <p className="text-sm text-muted-foreground">+260 000 000 000</p>
          </a>
          <a href="https://wa.me/260000000000" className="p-5 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition shadow-[var(--shadow-card)]">
            <MessageCircle className="h-5 w-5 text-[var(--gold)]" />
            <p className="font-semibold mt-3">WhatsApp</p>
            <p className="text-sm text-muted-foreground">Quick replies, all day</p>
          </a>
          <a href="mailto:hello@foodchainn.com" className="p-5 rounded-2xl bg-card border border-border hover:border-[var(--gold)] transition shadow-[var(--shadow-card)]">
            <Mail className="h-5 w-5 text-[var(--gold)]" />
            <p className="font-semibold mt-3">Email</p>
            <p className="text-sm text-muted-foreground">hello@foodchainn.com</p>
          </a>
          <div className="p-5 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)]">
            <Clock className="h-5 w-5 text-[var(--gold)]" />
            <p className="font-semibold mt-3">Open hours</p>
            <p className="text-sm text-muted-foreground">Mon–Sun · 09:00 – 22:00</p>
          </div>
        </div>

        <div className="mt-6 p-5 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] flex items-start gap-3">
          <MapPin className="h-5 w-5 text-[var(--gold)] mt-0.5" />
          <div>
            <p className="font-semibold">Classic Restaurant</p>
            <p className="text-sm text-muted-foreground">Livingstone, Zambia</p>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Powered by <span className="text-[var(--gold)] font-semibold">FoodChainn</span>
        </p>
      </main>
    </div>
  );
}