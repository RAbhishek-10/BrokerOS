import { X, Image as ImageIcon, Plus } from "lucide-react";

export function MediaManager({ images = [] }: { images?: string[] }) {
  // In a real app, this would manage an array of File objects or URLs and use drag-drop
  const mockImages = images.length > 0 ? images : [
    "bg-gradient-to-br from-[oklch(0.7_0.09_220)] to-[oklch(0.5_0.06_235)]",
    "bg-gradient-to-br from-[oklch(0.72_0.09_75)] to-[oklch(0.55_0.1_45)]"
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Media Gallery</h3>
        <span className="text-xs text-muted-foreground">{mockImages.length} / 20</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {mockImages.map((img, i) => (
          <div key={i} className={`group relative aspect-[4/3] overflow-hidden rounded-md ${img}`}>
            {/* For mockup, we use gradients. In real app, these are <img /> */}
            <button className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-background group-hover:opacity-100">
              <X className="h-3.5 w-3.5" />
            </button>
            {i === 0 && (
              <div className="absolute bottom-1.5 left-1.5 rounded bg-background/80 px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
                Cover
              </div>
            )}
          </div>
        ))}
        
        <button className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-border bg-secondary/30 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Plus className="h-5 w-5" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Add Photo</span>
        </button>
      </div>
    </div>
  );
}
