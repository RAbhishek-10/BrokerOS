import * as Dialog from "@radix-ui/react-dialog";
import { X, Smartphone, Mail, MessageSquare } from "lucide-react";
import { useState } from "react";
import { PrimaryButton, GhostButton } from "../ui-bits";
import { toast } from "sonner";

export function TemplateEditor({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [channel, setChannel] = useState<"whatsapp" | "email" | "sms">("whatsapp");
  const [body, setBody] = useState("Hi {name},\n\nThank you for reaching out regarding {project}. I've attached the brochure for your reference.\n\nLet me know when you'd like to schedule a site visit.\n\nBest,\n{agent}");

  // Mock replace variables for preview
  const previewText = body
    .replace(/{name}/g, "Rahul Sharma")
    .replace(/{project}/g, "Prestige Lakeside")
    .replace(/{agent}/g, "Rakesh Sharma");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Template saved successfully");
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="glass-panel fixed left-1/2 top-1/2 z-50 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-xl p-0 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <div className="flex h-[80vh] flex-col">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <Dialog.Title className="font-display text-xl font-semibold text-primary">
                Create Template
              </Dialog.Title>
              <Dialog.Close asChild>
                <button className="rounded-full p-2 hover:bg-secondary text-muted-foreground">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Editor Pane */}
              <div className="w-1/2 border-r border-border p-6 overflow-y-auto space-y-5 bg-background">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Template Name</label>
                  <input className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:ring-2 focus:ring-primary/40" placeholder="e.g. Brochure Share" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Channel</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button onClick={() => setChannel("whatsapp")} className={`flex items-center justify-center gap-2 rounded-md border py-2 text-sm transition ${channel === "whatsapp" ? "border-whatsapp bg-whatsapp/10 text-whatsapp-foreground font-semibold" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                      <MessageSquare className="h-4 w-4" /> WhatsApp
                    </button>
                    <button onClick={() => setChannel("email")} className={`flex items-center justify-center gap-2 rounded-md border py-2 text-sm transition ${channel === "email" ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                      <Mail className="h-4 w-4" /> Email
                    </button>
                    <button onClick={() => setChannel("sms")} className={`flex items-center justify-center gap-2 rounded-md border py-2 text-sm transition ${channel === "sms" ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                      <Smartphone className="h-4 w-4" /> SMS
                    </button>
                  </div>
                </div>

                {channel === "email" && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Subject Line</label>
                    <input className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:ring-2 focus:ring-primary/40" placeholder="e.g. Details about {project}" />
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message Body</label>
                    <div className="flex gap-2">
                      {["{name}", "{project}", "{agent}"].map(v => (
                        <button key={v} onClick={() => setBody(prev => prev + " " + v)} className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground hover:bg-border transition-colors">
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea 
                    rows={8}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full rounded-md border border-input bg-background p-3 text-sm focus:ring-2 focus:ring-primary/40 outline-none" 
                  />
                  {channel === "whatsapp" && (
                     <p className="text-xs text-muted-foreground mt-2">
                       WhatsApp templates require approval from Meta. This usually takes 5-10 minutes.
                     </p>
                  )}
                </div>
              </div>

              {/* Preview Pane */}
              <div className="w-1/2 bg-secondary/30 p-6 flex flex-col justify-center items-center">
                <div className="w-full max-w-sm">
                  <div className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live Preview</div>
                  
                  {channel === "whatsapp" ? (
                    <div className="rounded-xl bg-[#EFEAE2] p-4 shadow-sm border border-border/50">
                      <div className="rounded-lg rounded-tl-none bg-white p-3 text-[14px] shadow-sm whitespace-pre-wrap font-sans text-[#111B21]">
                        {previewText}
                        <div className="text-[10px] text-right text-muted-foreground mt-1">10:42 AM</div>
                      </div>
                    </div>
                  ) : channel === "sms" ? (
                    <div className="rounded-2xl bg-white p-4 shadow-sm border border-border flex flex-col gap-2">
                       <div className="self-center bg-secondary px-3 py-1 text-[10px] rounded-full text-muted-foreground">Text Message</div>
                       <div className="rounded-2xl bg-secondary/50 p-3 text-sm whitespace-pre-wrap">
                          {previewText}
                       </div>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-white p-5 shadow-sm border border-border text-sm whitespace-pre-wrap">
                      <div className="border-b border-border pb-3 mb-3 text-muted-foreground">
                        <span className="font-semibold text-foreground">From:</span> Rakesh Sharma <br/>
                        <span className="font-semibold text-foreground">Subject:</span> Details about Prestige Lakeside
                      </div>
                      {previewText}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-border bg-card px-6 py-4 rounded-b-xl">
              <Dialog.Close asChild>
                <GhostButton type="button">Cancel</GhostButton>
              </Dialog.Close>
              <PrimaryButton onClick={handleSubmit}>Save Template</PrimaryButton>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
