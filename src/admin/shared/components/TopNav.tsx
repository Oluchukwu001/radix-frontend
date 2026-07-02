"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

const TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/location-nodes": "Location Nodes",
  "/admin/hints": "Hints",
  "/admin/campus": "Campus",
  "/admin/navigation-sessions": "Navigation Sessions",
  "/admin/navigation-steps": "Navigation Steps",
  "/admin/navigation-edges": "Navigation Edges",
};

function resolveTitle(pathname: string | null) {
  if (!pathname) return "Dashboard";
  if (TITLES[pathname]) return TITLES[pathname];
  const match = Object.keys(TITLES).find(
    (key) => key !== "/admin" && pathname.startsWith(key)
  );
  return match ? TITLES[match] : "Dashboard";
}

export function TopNav() {
  const pathname = usePathname();
  const title = resolveTitle(pathname);

  return (
    <header className="flex h-16 items-center justify-between border-b border-neutral-800 bg-neutral-950 px-6">
      <h1 className="text-base font-semibold text-neutral-100">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
          />
          <input
            type="text"
            placeholder="Search..."
            className="w-56 rounded-md border border-neutral-800 bg-neutral-900 py-1.5 pl-9 pr-3 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-md p-2 text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100"
        >
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-sky-500" />
        </button>

        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-xs font-medium text-neutral-200"
        >
          AD
        </button>
      </div>
    </header>
  );
}
