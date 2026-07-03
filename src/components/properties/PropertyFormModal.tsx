import * as Dialog from "@radix-ui/react-dialog";
import { X, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { PrimaryButton, GhostButton } from "../ui-bits";
import { mockClient } from "../../lib/mock-client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getRandomGradient, type Property } from "../../lib/mock-data";
import { toast } from "sonner";

export function PropertyFormModal({
  open,
  onOpenChange,
  propertyToEdit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  propertyToEdit?: Property;
}) {
  const queryClient = useQueryClient();
  const isEditing = !!propertyToEdit;
  
  const [bhk, setBhk] = useState(propertyToEdit?.bhk || "3 BHK");
  const [location, setLocation] = useState(propertyToEdit?.project || "");
  const [description, setDescription] = useState(propertyToEdit?.description || "");
  const [isGenerating, setIsGenerating] = useState(false);

  const mutation = useMutation({
    mutationFn: (data: any) => {
      if (isEditing) {
        // Mock update
        return mockClient.updatePropertyStatus(propertyToEdit.id, data.status);
      } else {
        return mockClient.createProperty({
          project: data.project,
          unit: data.unit,
          price: data.price,
          bhk: data.bhk,
          area: data.area,
          status: data.status,
          coBroking: data.coBroking,
          description: data.description,
          floor: data.floor,
          facing: data.facing,
          possession: data.possession,
          gradient: getRandomGradient(),
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success(isEditing ? "Property updated" : "Property added");
      onOpenChange(false);
    },
  });

  const handleGenerateDescription = async () => {
    if (!bhk || !location) {
      toast.error("Please enter project name and BHK first");
      return;
    }
    setIsGenerating(true);
    try {
      const generated = await mockClient.generatePropertyDescription(bhk, location);
      setDescription(generated);
      toast.success("Description generated!");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    mutation.mutate({
      project: formData.get("project"),
      unit: formData.get("unit"),
      price: formData.get("price"),
      bhk: formData.get("bhk"),
      area: formData.get("area"),
      status: formData.get("status"),
      coBroking: formData.get("coBroking") === "on",
      description,
      floor: formData.get("floor"),
      facing: formData.get("facing"),
      possession: formData.get("possession"),
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="glass-panel fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-xl p-0 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <form onSubmit={handleSubmit} className="flex max-h-[85vh] flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <Dialog.Title className="font-display text-xl font-semibold text-primary">
                  {isEditing ? "Edit Property" : "Add Property"}
                </Dialog.Title>
                <Dialog.Description className="text-sm text-muted-foreground">
                  {isEditing ? "Update inventory details" : "Add a new unit to your inventory"}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" className="rounded-full p-2 hover:bg-secondary">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Project / Building</label>
                  <input required name="project" defaultValue={propertyToEdit?.project} onChange={(e) => setLocation(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. Prestige Lakeside" />
                </div>
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Unit Number</label>
                  <input required name="unit" defaultValue={propertyToEdit?.unit} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. Tower A - 1204" />
                </div>

                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">BHK</label>
                  <select name="bhk" value={bhk} onChange={(e) => setBhk(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40">
                    <option>1 BHK</option>
                    <option>2 BHK</option>
                    <option>3 BHK</option>
                    <option>4 BHK</option>
                    <option>Villa</option>
                    <option>Plot</option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Area (sqft)</label>
                  <input required name="area" defaultValue={propertyToEdit?.area} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. 1680 sqft" />
                </div>

                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</label>
                  <input required name="price" defaultValue={propertyToEdit?.price} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" placeholder="e.g. ₹1.42 Cr" />
                </div>
                <div className="col-span-2 sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</label>
                  <select name="status" defaultValue={propertyToEdit?.status || "Available"} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40">
                    <option value="Available">Available</option>
                    <option value="Held">Held (Negotiating)</option>
                    <option value="Reserved">Reserved (Token Paid)</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>
                
                <div className="col-span-2 space-y-1.5 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Description</label>
                    <button 
                      type="button" 
                      onClick={handleGenerateDescription}
                      disabled={isGenerating}
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline disabled:opacity-50"
                    >
                      {isGenerating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                      Generate with AI
                    </button>
                  </div>
                  <textarea 
                    name="description" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4} 
                    className="w-full rounded-md border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" 
                    placeholder="Property description..." 
                  />
                </div>

                <div className="col-span-2 flex items-center justify-between rounded-md border border-border bg-secondary/30 p-4 mt-2">
                  <div>
                    <div className="text-sm font-semibold">Co-broking ready</div>
                    <div className="text-xs text-muted-foreground">Make this unit visible to your network</div>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" name="coBroking" defaultChecked={propertyToEdit?.coBroking} className="peer sr-only" />
                    <div className="peer h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-border after:bg-card after:transition-all after:content-[''] peer-checked:bg-success peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
                  </label>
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
                {isEditing ? "Save changes" : "Add property"}
              </PrimaryButton>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
