"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Bike,
  Boxes,
  Cigarette,
  Coffee,
  CupSoda,
  Droplets,
  History,
  LayoutDashboard,
  Leaf,
  Package,
  PiggyBank,
  Settings,
  ShoppingBag,
  ShoppingBasket,
  SlidersHorizontal,
  Truck,
  UserCog,
  Users,
  UtensilsCrossed,
  Warehouse,
  Wrench,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { navItemsForRole, ROLE_LABELS, type Role } from "@/lib/rbac";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lib/timezone";
import { useEffect, useState } from "react";

const ICONS = {
  LayoutDashboard,
  Coffee,
  ShoppingBag,
  SlidersHorizontal,
  Droplets,
  Package,
  Warehouse,
  UtensilsCrossed,
  Wrench,
  Cigarette,
  CupSoda,
  Leaf,
  ShoppingBasket,
  Boxes,
  Bike,
  Truck,
  Users,
  PiggyBank,
  BarChart3,
  UserCog,
  History,
  Settings,
} as const;

type Props = {
  user: { fullName: string; role: Role; email: string };
  children: React.ReactNode;
};

export function AppShell({ user, children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const items = navItemsForRole(user.role);
  const [now, setNow] = useState(new Date());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  async function logout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f3f5f8]">
      {menuOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          aria-label="Fermer le menu"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[min(18rem,88vw)] flex-col bg-brand-900 text-slate-200 transition-transform duration-200 lg:w-64 lg:translate-x-0",
          menuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">MBC</p>
            <h1 className="mt-1 font-display text-lg font-semibold leading-tight text-white">Marouane Business Center</h1>
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Fermer le menu"
            onClick={() => setMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
          {items.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition",
                  active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
              >
                {Icon ? <Icon className="h-4 w-4" /> : null}
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="text-sm font-medium text-white">{user.fullName}</p>
          <p className="text-xs text-slate-400">{ROLE_LABELS[user.role]}</p>
          <button onClick={logout} className="mt-3 flex items-center gap-2 text-xs text-slate-400 hover:text-white">
            <LogOut className="h-3.5 w-3.5" />
            Déconnexion
          </button>
        </div>
      </aside>
      <div className="w-full min-w-0 lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:px-8">
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-800 lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="min-w-0 flex-1 truncate text-sm text-slate-600">
            <span className="font-medium text-slate-800 lg:hidden">MBC</span>
            <span className="hidden lg:inline">Logiciel de gestion — Café, Eau, Transport</span>
          </p>
          <p className="shrink-0 text-xs font-medium text-slate-700 sm:text-sm">{formatDateTime(now)}</p>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
