"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useApp } from "@/store/AppContext";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: "▦" },
  { href: "/scholarships", label: "Discover", icon: "⌕" },
  { href: "/applications", label: "Applications", icon: "☰" },
  { href: "/assistant", label: "AI Assistant", icon: "✦" },
  { href: "/documents", label: "Documents", icon: "📄" },
  { href: "/profile", label: "Profile", icon: "◎" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useApp();

  return (
    <aside className="hidden lg:flex w-60 flex-col border-r border-zinc-200 bg-white">
      <div className="flex h-14 items-center gap-2 border-b border-zinc-200 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white text-sm font-bold">
          S
        </div>
        <span className="font-semibold text-zinc-900 tracking-tight">ScholarPath</span>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {nav.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-zinc-100 text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              )}
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-200 p-4">
        {user && (
          <div className="mb-3">
            <p className="text-sm font-medium text-zinc-900 truncate">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-xs text-zinc-500 truncate">{user.email}</p>
          </div>
        )}
        <button
          onClick={logout}
          className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
