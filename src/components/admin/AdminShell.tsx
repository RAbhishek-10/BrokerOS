import { Link, useRouterState, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, Users, Settings, Database, Activity } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/tenants", label: "Tenants", icon: Users },
  { to: "/admin/system", label: "System Health", icon: Activity },
  { to: "/admin/database", label: "Database", icon: Database },
  { to: "/admin/settings", label: "Settings", icon: Settings },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 font-sans">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-slate-900 md:flex">
        <div className="flex h-16 items-center px-6">
          <div className="font-display text-xl font-bold text-white tracking-tight">
            BrokerOS<span className="text-blue-400">Admin</span>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1 px-4 py-4">
          {NAV.map(({ to, label, icon: Icon }) => {
            const active = to === "/admin" ? pathname === "/admin" : pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to as any}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>
        
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-white shrink-0">
              SA
            </div>
            <div className="min-w-0 text-white">
              <div className="truncate text-sm font-medium">System Admin</div>
              <div className="truncate text-xs text-slate-400">root@brokeros.com</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="md:ml-64">{children}</main>
    </div>
  );
}
