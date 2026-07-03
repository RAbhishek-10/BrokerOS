import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Users, Search, Link as LinkIcon, X } from "lucide-react";
import { PageHeader, PrimaryButton, GhostButton, StampChip } from "@/components/ui-bits";
import { NetworkInvites } from "@/components/network/NetworkInvites";
import { SharedInventory } from "@/components/network/SharedInventory";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/network")({
  component: NetworkPage,
  head: () => ({
    meta: [{ title: "Network — BrokerOS" }],
  }),
});

const partners = [
  { id: 1, name: "Nexus Realty", joined: "Mar 2024", properties: 42, activeDeals: 2 },
  { id: 2, name: "Urban Spaces", joined: "Jan 2024", properties: 18, activeDeals: 0 },
  { id: 3, name: "Prime Estates", joined: "Nov 2023", properties: 124, activeDeals: 5 },
];

function NetworkPage() {
  const [activeTab, setActiveTab] = useState<"inventory" | "partners">("inventory");
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Invite sent to ${inviteEmail}`);
    setIsInviteModalOpen(false);
    setInviteEmail("");
  };

  return (
    <>
      <PageHeader
        title="Broker Network"
        subtitle="Co-broke securely. Share inventory and split commissions seamlessly."
        actions={
          <PrimaryButton onClick={() => setIsInviteModalOpen(true)}>
            <Plus className="h-4 w-4" /> Invite Partner
          </PrimaryButton>
        }
      />

      <div className="border-b border-border bg-card px-5 md:px-8">
        <div className="flex gap-6 -mb-px">
          {[
            { id: "inventory", label: "Shared Inventory" },
            { id: "partners", label: "My Partners" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`border-b-2 py-4 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-8 md:px-8">
        <NetworkInvites />

        {activeTab === "inventory" && <SharedInventory />}

        {activeTab === "partners" && (
          <div className="space-y-4">
            <div className="relative max-w-sm mb-6">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search partners..."
                className="h-11 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div className="overflow-x-auto rounded-lg border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Partner</th>
                    <th className="px-5 py-3 font-semibold">Joined</th>
                    <th className="px-5 py-3 font-semibold text-right">Shared Properties</th>
                    <th className="px-5 py-3 font-semibold text-right">Active Deals</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {partners.map(p => (
                    <tr key={p.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-5 py-4 font-medium flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded bg-secondary font-semibold text-primary text-xs">
                          {p.name[0]}
                        </div>
                        {p.name}
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">{p.joined}</td>
                      <td className="px-5 py-4 text-right tabular-nums">{p.properties}</td>
                      <td className="px-5 py-4 text-right">
                        {p.activeDeals > 0 ? (
                          <StampChip tone="primary">{p.activeDeals} Deals</StampChip>
                        ) : (
                          <span className="text-muted-foreground tabular-nums">0</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button className="text-xs font-semibold text-destructive hover:underline">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <Dialog.Root open={isInviteModalOpen} onOpenChange={setIsInviteModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" />
          <Dialog.Content className="glass-panel fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl p-0 shadow-2xl">
            <form onSubmit={handleSendInvite}>
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <Dialog.Title className="font-display text-xl font-semibold text-primary">
                  Invite Partner
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button type="button" className="rounded-full p-2 hover:bg-secondary">
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-muted-foreground">
                  Invite another broker to join your network. Once connected, you can securely share properties and co-broke deals.
                </p>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Broker's Email or Phone</label>
                  <input 
                    required 
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" 
                    placeholder="partner@agency.com" 
                  />
                </div>
                
                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="h-px flex-1 bg-border" />
                  <span>OR</span>
                  <div className="h-px flex-1 bg-border" />
                </div>
                
                <GhostButton type="button" className="w-full flex justify-center mt-2 border-dashed border-2 border-border bg-secondary/30">
                  <LinkIcon className="h-4 w-4 mr-2" /> Copy Invite Link
                </GhostButton>
              </div>

              <div className="flex justify-end gap-3 border-t border-border bg-card px-6 py-4 rounded-b-xl">
                <Dialog.Close asChild>
                  <GhostButton type="button">Cancel</GhostButton>
                </Dialog.Close>
                <PrimaryButton type="submit">Send Invite</PrimaryButton>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
