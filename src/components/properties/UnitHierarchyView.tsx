import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Building2, Layers } from "lucide-react";
import { StampChip } from "../ui-bits";

type UnitHierarchyViewProps = {
  project: string;
  onSelectUnit: (unit: string) => void;
};

// Mock hierarchy data
const hierarchy = [
  {
    tower: "Tower A",
    floors: [
      {
        floor: "Floor 12",
        units: [
          { id: "A-1201", status: "Sold", bhk: "3 BHK" },
          { id: "A-1202", status: "Reserved", bhk: "3 BHK" },
          { id: "A-1203", status: "Available", bhk: "2 BHK" },
          { id: "A-1204", status: "Available", bhk: "3 BHK" },
        ]
      },
      {
        floor: "Floor 14",
        units: [
          { id: "A-1401", status: "Available", bhk: "3 BHK" },
          { id: "A-1402", status: "Held", bhk: "3 BHK" },
        ]
      }
    ]
  },
  {
    tower: "Tower B",
    floors: [
      {
        floor: "Floor 7",
        units: [
          { id: "B-701", status: "Available", bhk: "2 BHK" },
          { id: "B-702", status: "Reserved", bhk: "2 BHK" },
        ]
      }
    ]
  }
];

export function UnitHierarchyView({ project, onSelectUnit }: UnitHierarchyViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Building2 className="h-5 w-5 text-primary" />
        <h3 className="font-display text-lg text-primary">{project}</h3>
      </div>
      
      <Accordion.Root type="multiple" className="space-y-2">
        {hierarchy.map((tower, i) => (
          <Accordion.Item key={tower.tower} value={tower.tower} className="overflow-hidden rounded-md border border-border bg-card">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold transition-colors hover:bg-secondary [&[data-state=open]>svg]:rotate-180">
                <span className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                  {tower.tower}
                </span>
                <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[accordion-up_0.2s_ease-out] data-[state=open]:animate-[accordion-down_0.2s_ease-out]">
              <div className="border-t border-border px-4 py-3">
                {tower.floors.map((floor) => (
                  <div key={floor.floor} className="mb-4 last:mb-0">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {floor.floor}
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                      {floor.units.map((unit) => (
                        <button
                          key={unit.id}
                          onClick={() => onSelectUnit(unit.id)}
                          className="flex flex-col items-start gap-1 rounded-md border border-border bg-background p-2 text-left transition-colors hover:border-primary/50 hover:bg-secondary"
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="text-sm font-medium">{unit.id}</span>
                            <div className={`h-2 w-2 rounded-full ${
                              unit.status === 'Available' ? 'bg-success' :
                              unit.status === 'Held' ? 'bg-warning' :
                              unit.status === 'Reserved' ? 'bg-primary' : 'bg-muted'
                            }`} />
                          </div>
                          <span className="text-[10px] text-muted-foreground">{unit.bhk}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
