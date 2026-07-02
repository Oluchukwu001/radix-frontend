// Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Lightbulb,
  Building2,
  Navigation,
  Footprints,
  Waypoints,
  LayoutDashboard,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Location Nodes", href: "/admin/location-nodes", icon: MapPin },
  { label: "Hints", href: "/admin/hints", icon: Lightbulb },
  { label: "Campus", href: "/admin/campus", icon: Building2 },
  { label: "Navigation Sessions", href: "/admin/navigation-sessions", icon: Navigation },
  { label: "Navigation Steps", href: "/admin/navigation-steps", icon: Footprints },
  { label: "Navigation Edges", href: "/admin/navigation-edges", icon: Waypoints },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-600 text-sm font-semibold text-white">
          SN
        </div>
        <span className="text-sm font-semibold text-gray-900">
          School Nav Admin
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/admin" && pathname?.startsWith(item.href));
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-sky-100 text-sky-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  ].join(" ")}
                >
                  <Icon size={17} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-gray-200 p-4">
        <p className="text-xs text-gray-400">v1.0.0</p>
      </div>
    </aside>
  );
}