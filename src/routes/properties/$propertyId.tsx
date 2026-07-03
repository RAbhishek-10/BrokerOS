import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Edit, Trash2, MapPin, Share2 } from "lucide-react";
import { PageHeader, PrimaryButton, GhostButton, StampChip } from "@/components/ui-bits";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockClient } from "@/lib/mock-client";
import { MediaManager } from "@/components/properties/MediaManager";
import { PropertyFormModal } from "@/components/properties/PropertyFormModal";
import { toast } from "sonner";
import { EmptyState } from "@/components/ui/EmptyState";

export const Route = createFileRoute("/properties/$propertyId")({
  component: PropertyDetailPage,
});

function PropertyDetailPage() {
  const { propertyId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data: properties, isLoading } = useQuery({
    queryKey: ["properties"],
    queryFn: mockClient.getProperties,
  });

  const property = properties?.find((p) => p.id === propertyId);

  const deleteMutation = useMutation({
    mutationFn: () => mockClient.deleteProperty(propertyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success("Property deleted");
      navigate({ to: "/properties" });
    }
  });

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading property details...</div>;
  }

  if (!property) {
    return (
      <div className="p-8">
        <EmptyState 
          icon={MapPin} 
          title="Property not found" 
          description="The property you're looking for doesn't exist or was deleted."
          primaryAction={{ label: "Back to Properties", onClick: () => navigate({ to: "/properties" }) }}
        />
      </div>
    );
  }

  return (
    <>
      <div className="border-b border-border bg-card px-5 py-4 md:px-8">
        <Link to="/properties" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to inventory
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl text-primary">{property.project}</h1>
              {property.coBroking && (
                <span className="rounded-sm bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow">
                  ★ Shared
                </span>
              )}
            </div>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {property.unit}
            </p>
          </div>
          <div className="flex gap-2">
            <GhostButton onClick={() => setIsEditModalOpen(true)}>
              <Edit className="h-4 w-4" /> Edit
            </GhostButton>
            <GhostButton>
              <Share2 className="h-4 w-4" /> Share
            </GhostButton>
            <GhostButton className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => deleteMutation.mutate()}>
              <Trash2 className="h-4 w-4" />
            </GhostButton>
          </div>
        </div>
      </div>

      <div className="mx-5 mt-6 grid gap-6 md:mx-8 md:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 md:col-span-2">
          {/* Media */}
          <div className="tag-card p-5">
            <MediaManager />
          </div>

          {/* Description */}
          <div className="tag-card p-5">
            <h3 className="font-display text-lg text-primary">About this property</h3>
            <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground leading-relaxed">
              {property.description || "No description provided yet."}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price & Specs */}
          <div className="tag-card p-5">
            <div className="mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Asking Price</div>
              <div className="font-display text-4xl text-primary mt-1">{property.price}</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">BHK</div>
                <div className="font-medium mt-1">{property.bhk}</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Area</div>
                <div className="font-medium mt-1">{property.area}</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Status</div>
                <div className="mt-1"><StampChip tone="success">{property.status}</StampChip></div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Floor</div>
                <div className="font-medium mt-1">{property.floor || "-"}</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Facing</div>
                <div className="font-medium mt-1">{property.facing || "-"}</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Possession</div>
                <div className="font-medium mt-1">{property.possession || "-"}</div>
              </div>
            </div>
          </div>

          {/* Matched Leads (Mock UI) */}
          <div className="tag-card p-5">
            <h3 className="font-display text-lg text-primary mb-4">Matched Leads</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-md border border-border p-3">
                <div>
                  <div className="font-medium text-sm">Meera Iyer</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Budget: ₹1.2 - 1.5 Cr</div>
                </div>
                <GhostButton className="h-8 px-3 text-xs">View</GhostButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PropertyFormModal 
        open={isEditModalOpen} 
        onOpenChange={setIsEditModalOpen} 
        propertyToEdit={property} 
      />
    </>
  );
}
