import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Upload, Search, Filter, MoreVertical, Edit, Trash, LayoutList, MapPin } from "lucide-react";
import { PageHeader, PrimaryButton, GhostButton, StampChip } from "@/components/ui-bits";
import { useQuery } from "@tanstack/react-query";
import { mockClient } from "@/lib/mock-client";
import { PropertyFormModal } from "@/components/properties/PropertyFormModal";
import { BulkUploadDrawer } from "@/components/properties/BulkUploadDrawer";
import { PropertyCardSkeleton } from "@/components/ui/SkeletonCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { UnitHierarchyView } from "@/components/properties/UnitHierarchyView";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export const Route = createFileRoute("/properties")({
  component: PropertiesPage,
  head: () => ({
    meta: [
      { title: "Properties — BrokerOS" },
      {
        name: "description",
        content:
          "Your inventory in one place — every unit tagged with status, matched to leads, shareable with your co-broking network.",
      },
    ],
  }),
});

const FILTERS = ["All", "Available", "Held", "Reserved", "Sold"] as const;

function PropertiesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "hierarchy">("grid");
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);

  const { data: props = [], isLoading } = useQuery({
    queryKey: ["properties"],
    queryFn: mockClient.getProperties,
  });

  const visible = props.filter((p) => {
    if (filter !== "All" && p.status !== filter) return false;
    if (search && !p.project.toLowerCase().includes(search.toLowerCase()) && !p.unit.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <>
      <PageHeader
        title="Properties"
        subtitle="Your inventory. Tag it, share it, match it to the right lead."
        actions={
          <>
            <GhostButton className="hidden md:inline-flex" onClick={() => setIsBulkOpen(true)}>
              <Upload className="h-4 w-4" /> Bulk upload
            </GhostButton>
            <PrimaryButton onClick={() => setIsFormOpen(true)}>
              <Plus className="h-4 w-4" /> Add Property
            </PrimaryButton>
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search project, tower, unit…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 hidden md:flex">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`min-h-9 rounded-full px-3 text-xs font-semibold transition ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground/70 hover:bg-secondary/70"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex gap-2">
          <div className="flex rounded-md border border-border bg-card p-0.5 text-xs font-semibold">
            <button
              onClick={() => setViewMode("grid")}
              className={`min-h-9 rounded px-3 transition ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode("hierarchy")}
              className={`min-h-9 rounded px-3 transition ${viewMode === "hierarchy" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              Hierarchy
            </button>
          </div>
        </div>
      </div>

      <div className="mx-5 mb-16 md:mx-8">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => <PropertyCardSkeleton key={i} />)}
          </div>
        ) : visible.length === 0 ? (
          <EmptyState 
            icon={MapPin} 
            title="No properties found" 
            description="Add your first property or try changing your filters."
            primaryAction={{ label: "Add Property", onClick: () => setIsFormOpen(true) }}
            secondaryAction={{ label: "Bulk Upload", onClick: () => setIsBulkOpen(true) }}
            className="my-8"
          />
        ) : viewMode === "hierarchy" ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <UnitHierarchyView 
              project="Prestige Lakeside" 
              onSelectUnit={() => {}} 
            />
            <UnitHierarchyView 
              project="Sobha Dream Acres" 
              onSelectUnit={() => {}} 
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <article key={p.id} className="tag-card tag-card-hover relative overflow-hidden group">
                <Link to="/properties/$propertyId" params={{ propertyId: p.id }} className="absolute inset-0 z-10" />
                
                {/* Photo */}
                <div className={`relative aspect-[16/9] bg-gradient-to-br ${p.gradient}`}>
                  {p.coBroking && (
                    <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow">
                      ★ Shared
                    </span>
                  )}
                  {p.status === "Sold" && (
                    <span className="stamp-diagonal absolute right-6 top-6 text-lg text-destructive">
                      SOLD
                    </span>
                  )}
                  <span
                    className={`corner-stamp ${
                      p.status === "Available"
                        ? "bg-success text-success-foreground"
                        : p.status === "Held"
                          ? "bg-warning text-warning-foreground"
                          : p.status === "Reserved"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                    }`}
                    style={{ top: "auto", bottom: "-6px", right: "12px" }}
                  >
                    {p.status}
                  </span>
                </div>
                
                <div className="p-4 relative">
                  {/* Context Menu */}
                  <div className="absolute right-2 top-2 z-20">
                    <DropdownMenu.Root>
                      <DropdownMenu.Trigger asChild>
                        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-background/80 opacity-0 backdrop-blur transition-opacity hover:bg-secondary group-hover:opacity-100">
                          <MoreVertical className="h-4 w-4 text-foreground" />
                        </button>
                      </DropdownMenu.Trigger>
                      <DropdownMenu.Portal>
                        <DropdownMenu.Content className="z-50 min-w-[160px] rounded-md border border-border bg-popover p-1 text-sm shadow-md animate-in fade-in zoom-in-95">
                          <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 outline-none hover:bg-secondary focus:bg-secondary">
                            <Edit className="h-4 w-4" /> Edit
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="my-1 h-px bg-border" />
                          <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-destructive outline-none hover:bg-destructive/10 focus:bg-destructive/10">
                            <Trash className="h-4 w-4" /> Delete
                          </DropdownMenu.Item>
                        </DropdownMenu.Content>
                      </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 pr-6">
                      <div className="truncate font-semibold">{p.project}</div>
                      <div className="text-xs text-muted-foreground">{p.unit}</div>
                    </div>
                    <div className="font-display text-lg tabular-nums text-primary shrink-0">{p.price}</div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StampChip tone="muted">{p.bhk}</StampChip>
                    <StampChip tone="muted">{p.area}</StampChip>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <PropertyFormModal open={isFormOpen} onOpenChange={setIsFormOpen} />
      <BulkUploadDrawer open={isBulkOpen} onOpenChange={setIsBulkOpen} />
    </>
  );
}
