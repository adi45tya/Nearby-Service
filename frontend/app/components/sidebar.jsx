"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Settings,
  MapPin,
  LogOut,
} from "lucide-react";

const items = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    to: "/admin/addservices",
    label: "Add Service",
    icon: PlusCircle,
  },
  {
    to: "/admin/manageservices",
    label: "Manage Services",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-sidebar lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <MapPin className="h-5 w-5" />
        </div>

        <div className="leading-tight">
          <div className="text-sm font-semibold">
            NearbyFinder
          </div>
          <div className="text-xs text-muted-foreground">
            Admin Panel
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {items.map((it) => {
          const active = it.exact
            ? pathname === it.to
            : pathname.startsWith(it.to);

          const Icon = it.icon;

          return (
            <Link
              key={it.to}
              href={it.to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}