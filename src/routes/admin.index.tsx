import { createFileRoute } from "@tanstack/react-router";
import { Users, Building2, Activity, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

const stats = [
  { label: "Total Tenants", value: "142", trend: "+12 this month", icon: Building2, color: "text-blue-600", bg: "bg-blue-100" },
  { label: "Active Brokers", value: "845", trend: "+54 this month", icon: Users, color: "text-emerald-600", bg: "bg-emerald-100" },
  { label: "MRR", value: "$42,500", trend: "+15% this month", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-100" },
  { label: "System Uptime", value: "99.99%", trend: "All systems operational", icon: Activity, color: "text-amber-600", bg: "bg-amber-100" },
];

function AdminDashboard() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Platform Overview</h1>
      <p className="text-slate-500 mb-8">Metrics and performance across all BrokerOS tenants.</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map(s => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${s.bg} ${s.color}`}>
                <s.icon className="h-6 w-6" />
              </div>
            </div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">{s.label}</div>
            <div className="mt-2 text-3xl font-bold text-slate-900">{s.value}</div>
            <div className="mt-2 text-sm text-slate-500">{s.trend}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
