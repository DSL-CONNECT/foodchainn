import { Link, useLocation } from "@tanstack/react-router";
import { Home, UtensilsCrossed, ShoppingBag, Phone, User as UserIcon, LogIn, LogOut, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import logoBg from "@/assets/logo-bg.png";
import { useEffect } from "react";

const links = [
  { to: "/" as const, label: "Home", icon: Home },
  { to: "/menu" as const, label: "Menu", icon: UtensilsCrossed },
  { to: "/order" as const, label: "Order", icon: ShoppingBag },
  { to: "/contact" as const, label: "Contact", icon: Phone },
];

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close on route change
  useEffect(() => { onClose(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [location.pathname]);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-black/5">
          <img src={logoBg} alt="FoodChainn" className="h-10 w-auto" />
          <button onClick={onClose} aria-label="Close menu" className="h-10 w-10 grid place-items-center rounded-full hover:bg-neutral-100">
            <X className="h-5 w-5 text-neutral-900" />
          </button>
        </div>

        <nav className="p-4">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex items-center gap-4 px-4 py-4 rounded-2xl text-neutral-800 hover:bg-neutral-100 transition-colors"
              activeProps={{ className: "flex items-center gap-4 px-4 py-4 rounded-2xl bg-neutral-900 text-white" }}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 inset-x-0 p-5 border-t border-black/5 bg-neutral-50">
          {user ? (
            <div className="space-y-3">
              <Link to="/profile" className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/5">
                <div className="h-10 w-10 rounded-full bg-[var(--gold)] grid place-items-center text-primary-foreground font-bold">
                  {(profile?.full_name || user.email || "U").charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-neutral-900 truncate">{profile?.full_name || "Your profile"}</p>
                  <p className="text-xs text-neutral-500 truncate">{user.email}</p>
                </div>
                <UserIcon className="h-4 w-4 text-neutral-400" />
              </Link>
              <button
                onClick={async () => { await signOut(); onClose(); }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-neutral-900 text-white font-medium hover:bg-neutral-800"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-primary-foreground font-semibold shadow-[var(--shadow-gold)]"
              style={{ background: "var(--gradient-gold)" }}
            >
              <LogIn className="h-4 w-4" /> Log in / Sign up
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}