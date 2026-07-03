import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, MoreVertical, Edit, Shield } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export const Route = createFileRoute("/admin/tenants")({
  component: AdminTenants,
});

const mockTenants = [
  { id: 1, name: "Nexus Realty", domain: "nexus.brokeros.com", plan: "Pro", users: 12, status: "Active" },
  { id: 2, name: "Urban Spaces", domain: "urban.brokeros.com", plan: "Enterprise", users: 45, status: "Active" },
  { id: 3, name: "Prime Estates", domain: "prime.brokeros.com", plan: "Starter", users: 3, status: "Past Due" },
  { id: 4, name: "Apex Properties", domain: "apex.brokeros.com", plan: "Pro", users: 8, status: "Active" },
];

function AdminTenants() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Tenants</h1>
          <p className="text-slate-500">Manage all registered brokerages and their workspaces.</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
          <Plus className="h-4 w-4" /> Provision Tenant
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search by name or domain..."
              className="h-10 w-full rounded-md border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Tenant Name</th>
                <th className="px-6 py-4 font-semibold">Domain</th>
                <th className="px-6 py-4 font-semibold">Plan</th>
                <th className="px-6 py-4 font-semibold text-right">Users</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mockTenants.map(t => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{t.name}</td>
                  <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer">{t.domain}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {t.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums font-medium text-slate-700">{t.users}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      t.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu.Root>
                      <DropdownMenu.Trigger asChild>
                        <button className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Portal>
                        <DropdownMenu.Content align="end" className="z-50 min-w-[160px] rounded-md border border-slate-200 bg-white p-1 text-sm shadow-lg">
                          <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 outline-none hover:bg-slate-100">
                            <Edit className="h-4 w-4 text-slate-500" /> Edit Details
                          </DropdownMenu.Item>
                          <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 outline-none hover:bg-slate-100">
                            <Shield className="h-4 w-4 text-slate-500" /> Impersonate
                          </DropdownMenu.Item>
                        </DropdownMenu.Content>
                      </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
