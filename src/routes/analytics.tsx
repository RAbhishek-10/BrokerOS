import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, GhostButton } from "@/components/ui-bits";
import { Download, Calendar } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { toast } from "sonner";
import { useTenant } from "@/lib/tenant-context";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
  head: () => ({
    meta: [{ title: "Analytics — BrokerOS" }],
  }),
});

const funnelData = [
  { stage: "New", count: 120 },
  { stage: "Contacted", count: 85 },
  { stage: "Site Visit", count: 45 },
  { stage: "Negotiation", count: 18 },
  { stage: "Closed", count: 8 },
];

const revenueData = [
  { month: "Jan", revenue: 2.1, projected: 2.1 },
  { month: "Feb", revenue: 3.4, projected: 3.4 },
  { month: "Mar", revenue: 1.8, projected: 1.8 },
  { month: "Apr", revenue: 4.2, projected: 4.2 },
  { month: "May", revenue: 3.8, projected: 3.8 },
  { month: "Jun", revenue: null, projected: 5.1 },
];

const sourceData = [
  { name: "Portal", value: 45 },
  { name: "WhatsApp", value: 30 },
  { name: "Website", value: 15 },
  { name: "Referral", value: 10 },
];

const teamData = [
  { name: "Rakesh Sharma", leads: 42, visits: 12, closed: 3, responseTime: "12 mins" },
  { name: "Priya K.", leads: 58, visits: 18, closed: 4, responseTime: "8 mins" },
  { name: "Ajay N.", leads: 31, visits: 8, closed: 1, responseTime: "45 mins" },
];

function AnalyticsPage() {
  const { config } = useTenant();
  const COLORS = [config.primaryColor, config.accentColor, "#A3A3A3", "#525252"];

  const handleExport = () => {
    toast.success("Analytics report exported as CSV");
  };

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Track your pipeline, team performance, and projected revenue."
        actions={
          <div className="flex gap-2">
            <select className="h-11 rounded-md border border-input bg-background px-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/40">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>This Year</option>
            </select>
            <GhostButton onClick={handleExport}>
              <Download className="h-4 w-4" /> Export CSV
            </GhostButton>
          </div>
        }
      />

      <div className="px-5 py-6 md:px-8 space-y-6">
        
        {/* Top row: Funnel & Revenue */}
        <div className="grid gap-6 md:grid-cols-2">
          
          <div className="tag-card p-5">
            <h3 className="font-display text-lg text-primary mb-6">Conversion Funnel</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-border)" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                  <RechartsTooltip cursor={{ fill: 'var(--color-secondary)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="count" fill={config.primaryColor} radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="tag-card p-5">
            <h3 className="font-display text-lg text-primary mb-6">Revenue Forecast (₹ Cr)</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                  <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Line type="monotone" dataKey="revenue" stroke={config.primaryColor} strokeWidth={3} dot={{ r: 4, fill: config.primaryColor }} />
                  <Line type="monotone" dataKey="projected" stroke={config.accentColor} strokeWidth={3} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Bottom row: Sources & Team */}
        <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
          
          <div className="tag-card p-5 flex flex-col">
            <h3 className="font-display text-lg text-primary mb-2">Lead Sources</h3>
            <div className="h-[250px] w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {sourceData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-muted-foreground">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="tag-card overflow-hidden flex flex-col">
            <div className="p-5 border-b border-border">
              <h3 className="font-display text-lg text-primary">Team Performance</h3>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Agent Name</th>
                    <th className="px-5 py-3 font-semibold text-right">Leads</th>
                    <th className="px-5 py-3 font-semibold text-right">Site Visits</th>
                    <th className="px-5 py-3 font-semibold text-right">Closed Deals</th>
                    <th className="px-5 py-3 font-semibold text-right">Avg Response</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {teamData.map(member => (
                    <tr key={member.name} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-5 py-4 font-medium">{member.name}</td>
                      <td className="px-5 py-4 text-right tabular-nums">{member.leads}</td>
                      <td className="px-5 py-4 text-right tabular-nums">{member.visits}</td>
                      <td className="px-5 py-4 text-right tabular-nums">{member.closed}</td>
                      <td className="px-5 py-4 text-right">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                          parseInt(member.responseTime) < 15 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                        }`}>
                          {member.responseTime}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}
