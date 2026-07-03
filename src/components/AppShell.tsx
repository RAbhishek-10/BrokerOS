import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Users, Building2, Network, Settings, Bell, Search, Zap, BarChart3, Handshake } from "lucide-react";
import type { ReactNode } from "react";
import { useTenant } from "../lib/tenant-context";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/leads", label: "Leads", icon: Users },
  { to: "/deals", label: "Deals", icon: Handshake },
  { to: "/properties", label: "Properties", icon: Building2 },
  { to: "/automation", label: "Automation", icon: Zap },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/network", label: "Network", icon: Network },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { config } = useTenant();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border bg-card/60 backdrop-blur md:flex">
        <div className="flex items-center gap-2 px-5 py-6">
          <div 
            className="flex h-9 w-9 items-center justify-center rounded-md text-primary-foreground shadow-sm"
            style={{ backgroundColor: config.primaryColor }}
          >
            <span className="font-display text-lg leading-none">
              {config.firmName.charAt(0)}
            </span>
          </div>
          <div>
            <div className="font-display text-lg leading-tight text-primary">
              {config.firmName}
            </div>
            <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
              Broker workspace
            </div>
          </div>
        </div>
        
        <div className="px-3 pb-4">
          <button className="flex w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary">
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4" /> Search...
            </span>
            <kbd className="hidden rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium sm:inline-block">
              ⌘K
            </kbd>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2 scrollbar-hide">
          {NAV.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`mb-1 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2.25} />
                {label}
              </Link>
            );
          })}
        </nav>
        
        <div className="border-t border-border px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <button className="relative rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-warning">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warning opacity-75"></span>
              </span>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 font-semibold text-primary shrink-0">
              R
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">Rakesh Sharma</div>
              <div className="truncate text-xs text-muted-foreground">Owner</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="pb-20 md:ml-60 md:pb-0">{children}</main>

      {/* Mobile bottom tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur md:hidden overflow-x-auto scrollbar-hide">
        <div className="flex w-max min-w-full px-2">
          {NAV.slice(0, 5).map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 px-3 py-2 text-[11px] font-medium ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={active ? 2.5 : 2} />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
