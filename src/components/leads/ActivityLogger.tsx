import { useState } from "react";
import { Phone, Calendar, FileText, CheckCircle2 } from "lucide-react";
import { PrimaryButton } from "../ui-bits";
import { toast } from "sonner";

export function ActivityLogger() {
  const [activeMode, setActiveMode] = useState<"none" | "call" | "visit" | "note">("none");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setActiveMode("none");
      toast.success("Activity logged");
    }, 600);
  };

  if (activeMode !== "none") {
    return (
      <div className="border-t border-border bg-card p-4 shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
        <form onSubmit={handleSubmit}>
          <div className="mb-3 flex items-center justify-between">
            <div className="font-semibold text-sm">
              {activeMode === "call" ? "Log a Call" : activeMode === "visit" ? "Schedule Visit" : "Add Note"}
            </div>
            <button 
              type="button" 
              onClick={() => setActiveMode("none")}
              className="text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
          </div>

          {activeMode === "call" && (
            <div className="space-y-3">
              <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                <option>Connected</option>
                <option>Left Voicemail</option>
                <option>No Answer</option>
                <option>Busy</option>
              </select>
              <textarea rows={2} placeholder="Call summary..." className="w-full rounded-md border border-input bg-background p-3 text-sm outline-none" />
            </div>
          )}

          {activeMode === "visit" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input type="date" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" />
                <input type="time" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" />
              </div>
              <input placeholder="Property (e.g. Prestige Lakeside)" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" />
            </div>
          )}

          {activeMode === "note" && (
            <textarea rows={3} placeholder="Type your note here..." className="w-full rounded-md border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
          )}

          <div className="mt-3 flex justify-end">
            <PrimaryButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Log"}
            </PrimaryButton>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2 border-t border-border bg-card p-4 shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => setActiveMode("call")}
        className="flex min-h-12 flex-col items-center justify-center gap-1.5 rounded-md border border-border bg-secondary/30 transition-colors hover:bg-secondary"
      >
        <Phone className="h-4 w-4 text-primary" />
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Log Call</span>
      </button>
      
      <button 
        onClick={() => setActiveMode("visit")}
        className="flex min-h-12 flex-col items-center justify-center gap-1.5 rounded-md border border-border bg-secondary/30 transition-colors hover:bg-secondary"
      >
        <Calendar className="h-4 w-4 text-warning" />
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Site Visit</span>
      </button>

      <button 
        onClick={() => setActiveMode("note")}
        className="flex min-h-12 flex-col items-center justify-center gap-1.5 rounded-md border border-border bg-secondary/30 transition-colors hover:bg-secondary"
      >
        <FileText className="h-4 w-4 text-accent" />
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Add Note</span>
      </button>
    </div>
  );
}
