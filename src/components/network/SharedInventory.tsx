import { Building2, ArrowRight } from "lucide-react";
import { StampChip, GhostButton } from "../ui-bits";
import { getRandomGradient } from "@/lib/mock-data";

const inventory = [
  { id: 1, broker: "Nexus Realty", project: "Godrej Splendour", unit: "Phase 2, 3BHK", price: "₹1.25 Cr", comm: "1.5%", gradient: getRandomGradient() },
  { id: 2, broker: "Nexus Realty", project: "Godrej Splendour", unit: "Phase 1, 2BHK", price: "₹95 L", comm: "1.5%", gradient: getRandomGradient() },
  { id: 3, broker: "Urban Spaces", project: "Rohan Upavan", unit: "Tower C, 3BHK", price: "₹1.10 Cr", comm: "2%", gradient: getRandomGradient() },
];

export function SharedInventory() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-primary">Shared Inventory</h3>
        <select className="h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/40">
          <option>All Partners</option>
          <option>Nexus Realty</option>
          <option>Urban Spaces</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {inventory.map(item => (
          <article key={item.id} className="tag-card tag-card-hover group cursor-pointer overflow-hidden">
            <div className={`relative aspect-[21/9] bg-gradient-to-br ${item.gradient}`}>
               <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow">
                 {item.broker}
               </span>
               <span
                 className="corner-stamp bg-[color:var(--brass)] text-white"
                 style={{ top: "auto", bottom: "-6px", right: "12px" }}
               >
                 {item.comm} split
               </span>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold">{item.project}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.unit}</div>
                </div>
                <div className="font-display text-lg text-primary shrink-0 tabular-nums">{item.price}</div>
              </div>
              <div className="mt-4 flex gap-2">
                 <GhostButton className="h-8 flex-1 text-xs">Request Info</GhostButton>
                 <GhostButton className="h-8 flex-1 text-xs">Match Leads</GhostButton>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
