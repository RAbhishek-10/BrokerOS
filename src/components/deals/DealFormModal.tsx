import { Drawer } from "vaul";
import { X, Handshake, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { PrimaryButton, GhostButton } from "../ui-bits";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export function DealFormModal({
  open,
  onOpenChange,
  leadId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leadId?: string;
}) {
  const [price, setPrice] = useState(15000000); // 1.5 Cr
  const [commissionPct, setCommissionPct] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const commissionRs = (price * (commissionPct / 100)).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock API call
    await new Promise(r => setTimeout(r, 1000));
    
    toast.success("Deal created successfully! 🎉");
    queryClient.invalidateQueries({ queryKey: ["deals"] });
    setIsSubmitting(false);
    onOpenChange(false);
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} direction="right">
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" />
        <Drawer.Content className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-lg flex-col bg-background shadow-2xl outline-none">
          <form onSubmit={handleSubmit} className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Handshake className="h-5 w-5" />
                </div>
                <Drawer.Title className="font-display text-xl font-semibold text-primary">
                  Convert to Deal
                </Drawer.Title>
              </div>
              <Drawer.Close className="rounded-full p-2 hover:bg-secondary">
                <span className="sr-only">Close</span>✕
              </Drawer.Close>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold mb-3">Deal Details</h3>
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Property</label>
                      <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:ring-2 focus:ring-primary/40">
                        <option>Prestige Lakeside • A-1204</option>
                        <option>Sobha Dream Acres • D-1401</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Final Price (₹)</label>
                        <input 
                          type="number" 
                          value={price}
                          onChange={(e) => setPrice(Number(e.target.value))}
                          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:ring-2 focus:ring-primary/40 font-mono" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Commission (%)</label>
                        <input 
                          type="number"
                          step="0.1" 
                          value={commissionPct}
                          onChange={(e) => setCommissionPct(Number(e.target.value))}
                          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:ring-2 focus:ring-primary/40 font-mono" 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-accent/10 border border-accent/20 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brass)]">Estimated Commission</div>
                  <div className="mt-1 font-display text-3xl tabular-nums text-primary">{commissionRs}</div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="text-sm font-semibold mb-3">Timeline</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Token Date</label>
                      <input type="date" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Agreement Date</label>
                      <input type="date" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="border-t border-border p-4 flex gap-3 bg-card">
              <Drawer.Close asChild>
                <GhostButton type="button" className="flex-1">Cancel</GhostButton>
              </Drawer.Close>
              <PrimaryButton type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Deal
              </PrimaryButton>
            </div>
          </form>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
