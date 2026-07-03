import * as Dialog from "@radix-ui/react-dialog";
import { X, Loader2 } from "lucide-react";
import { useState } from "react";
import { PrimaryButton, GhostButton } from "../ui-bits";
import { mockClient } from "../../lib/mock-client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Lead } from "@/lib/mock-data";

export function LeadFormModal({
  open,
  onOpenChange,
  leadToEdit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leadToEdit?: Lead;
}) {
  const queryClient = useQueryClient();
  const isEditing = !!leadToEdit;

  const mutation = useMutation({
    mutationFn: (data: any) => {
      if (isEditing) {
        // Mock update 
        return new Promise(resolve => setTimeout(resolve, 500)); 
      } else {
        return mockClient.createLead({
          name: data.name,
          phone: data.phone,
          email: data.email,
          source: data.source,
          stage: data.stage,
          budget: data.budget,
          requirement: data.requirement,
          agent: data.agent,
          notes: data.notes,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      toast.success(isEditing ? "Lead updated" : "Lead added");
      onOpenChange(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    mutation.mutate(Object.fromEntries(formData));
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="glass-panel fixed left-1/2 top-1/2 z-50 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-xl p-0 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <form onSubmit={handleSubmit} className="flex max-h-[85vh] flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <Dialog.Title className="font-display text-xl font-semibold text-primary">
                  {isEditing ? "Edit Lead" : "Add Lead"}
                </Dialog.Title>
                <Dialog.Description className="text-sm text-muted-foreground">
                  {isEditing ? "Update lead details" : "Add a new prospect to your pipeline"}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" className="rounded-full p-2 hover:bg-secondary">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name</label>
                  <input required name="name" defaultValue={leadToEdit?.name} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. Rahul Sharma" />
                </div>
                
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone Number</label>
                  <input required name="phone" defaultValue={leadToEdit?.phone} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="+91 98765 43210" />
                </div>
                
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email (Optional)</label>
                  <input name="email" type="email" defaultValue={leadToEdit?.email} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="rahul@example.com" />
                </div>

                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Source</label>
                  <select name="source" defaultValue={leadToEdit?.source || "Manual"} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="Manual">Manual Entry</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Portal">Property Portal (99acres/MagicBricks)</option>
                    <option value="Website">Your Website</option>
                  </select>
                </div>
                
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Initial Stage</label>
                  <select name="stage" defaultValue={leadToEdit?.stage || "New"} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="New">New Lead</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Site Visit">Site Visit</option>
                    <option value="Negotiation">Negotiation</option>
                  </select>
                </div>

                <div className="col-span-2 border-t border-border pt-4 pb-2">
                  <h4 className="text-sm font-semibold">Requirements & Notes</h4>
                </div>

                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Budget Range</label>
                  <input name="budget" defaultValue={leadToEdit?.budget} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. ₹1 Cr - 1.5 Cr" />
                </div>
                
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Assign To Agent</label>
                  <select name="agent" defaultValue={leadToEdit?.agent || "Rakesh Sharma"} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="Rakesh Sharma">Rakesh Sharma (You)</option>
                    <option value="Priya K.">Priya K.</option>
                    <option value="Ajay N.">Ajay N.</option>
                  </select>
                </div>

                <div className="col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Requirements</label>
                  <input name="requirement" defaultValue={leadToEdit?.requirement} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. 3BHK in Whitefield" />
                </div>

                <div className="col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Private Notes</label>
                  <textarea name="notes" defaultValue={leadToEdit?.notes} rows={3} className="w-full rounded-md border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="Any additional context..." />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t border-border bg-secondary/20 px-6 py-4 rounded-b-xl">
              <Dialog.Close asChild>
                <GhostButton type="button">Cancel</GhostButton>
              </Dialog.Close>
              <PrimaryButton type="submit" disabled={mutation.isPending}>
                {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isEditing ? "Save changes" : "Add lead"}
              </PrimaryButton>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
