import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PrimaryButton, StampChip } from "@/components/ui-bits";
import { Handshake, Search, ArrowRight } from "lucide-react";
import { DealFormModal } from "@/components/deals/DealFormModal";

export const Route = createFileRoute("/deals")({
  component: DealsPage,
  head: () => ({
    meta: [{ title: "Deals — BrokerOS" }],
  }),
});

const mockDeals = [
  { id: 1, lead: "Rahul Sharma", property: "Prestige Lakeside • A-1204", price: "₹1.42 Cr", commPct: "2%", commRs: "₹2,84,000", stage: "Registration", agent: "Priya K." },
  { id: 2, lead: "Neha Gupta", property: "Sobha Dream Acres • D-1401", price: "₹1.85 Cr", commPct: "1.5%", commRs: "₹2,77,500", stage: "Closed", agent: "Rakesh Sharma" },
  { id: 3, lead: "Anil Kapoor", property: "Brigade Cornerstone • B-702", price: "₹98 L", commPct: "2%", commRs: "₹1,96,000", stage: "Agreement", agent: "Ajay N." },
];

function DealsPage() {
  const [isDealModalOpen, setIsDealModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <>
      <PageHeader
        title="Deals"
        subtitle="Track conversions, commissions, and upcoming registrations."
        actions={
          <PrimaryButton onClick={() => setIsDealModalOpen(true)}>
            <Handshake className="h-4 w-4" /> New Deal
          </PrimaryButton>
        }
      />

      <div className="px-5 py-4 md:px-8">
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search deals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Client & Property</th>
                <th className="px-4 py-3 font-semibold text-right">Sale Price</th>
                <th className="px-4 py-3 font-semibold text-right">Commission</th>
                <th className="px-4 py-3 font-semibold">Stage</th>
                <th className="px-4 py-3 font-semibold">Agent</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockDeals.map(deal => (
                <tr key={deal.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-semibold">{deal.lead}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{deal.property}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-medium">{deal.price}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="font-mono font-semibold text-primary">{deal.commRs}</div>
                    <div className="text-[10px] text-muted-foreground">{deal.commPct}</div>
                  </td>
                  <td className="px-4 py-3">
                    <StampChip tone={deal.stage === "Closed" ? "success" : deal.stage === "Registration" ? "primary" : "warning"}>
                      {deal.stage}
                    </StampChip>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{deal.agent}</td>
                  <td className="px-4 py-3 text-right">
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-secondary">
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DealFormModal open={isDealModalOpen} onOpenChange={setIsDealModalOpen} />
    </>
  );
}
