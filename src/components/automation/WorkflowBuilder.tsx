import { useState } from "react";
import { X, Play, Clock, MessageSquare, ArrowDown, Plus } from "lucide-react";
import { PrimaryButton, GhostButton } from "../ui-bits";
import { toast } from "sonner";
import * as Dialog from "@radix-ui/react-dialog";

export function WorkflowBuilder({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [steps, setSteps] = useState([
    { id: 1, type: "trigger", config: "Lead Stage: New" },
    { id: 2, type: "action", config: "Send WhatsApp: Brochure Share" },
  ]);

  const addStep = () => {
    setSteps([...steps, { id: Date.now(), type: "wait", config: "Wait 2 days" }]);
  };

  const removeStep = (id: number) => {
    setSteps(steps.filter(s => s.id !== id));
  };

  const handleSave = () => {
    toast.success("Workflow saved & activated");
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" />
        <Dialog.Content className="glass-panel fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-xl p-0 shadow-2xl">
          <div className="flex h-[75vh] flex-col">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <Dialog.Title className="font-display text-xl font-semibold text-primary">
                Build Workflow
              </Dialog.Title>
              <Dialog.Close asChild>
                <button className="rounded-full p-2 hover:bg-secondary">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            <div className="flex-1 overflow-y-auto bg-secondary/10 p-6 flex flex-col items-center">
              
              <div className="w-full max-w-md space-y-2">
                <input 
                  className="h-12 w-full rounded-md border border-transparent bg-transparent px-0 text-xl font-display text-center outline-none focus:border-input focus:bg-background" 
                  defaultValue="New Lead Welcome Sequence"
                />
              </div>

              <div className="w-full max-w-md mt-8 space-y-4">
                {steps.map((step, index) => (
                  <div key={step.id} className="relative flex flex-col items-center">
                    <div className="w-full tag-card flex items-center justify-between p-4 group">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full shadow-inner ${
                          step.type === 'trigger' ? 'bg-success/20 text-success' :
                          step.type === 'wait' ? 'bg-warning/20 text-warning' : 'bg-whatsapp/20 text-whatsapp-foreground'
                        }`}>
                          {step.type === 'trigger' ? <Play className="h-5 w-5" /> :
                           step.type === 'wait' ? <Clock className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
                        </div>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            {step.type === 'trigger' ? 'When this happens' : step.type === 'wait' ? 'Delay' : 'Then do this'}
                          </div>
                          <div className="font-medium mt-0.5">{step.config}</div>
                        </div>
                      </div>
                      
                      {index > 0 && (
                        <button onClick={() => removeStep(step.id)} className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive transition-opacity">
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    
                    {index < steps.length - 1 && (
                      <div className="h-8 w-px bg-border my-1" />
                    )}
                  </div>
                ))}
                
                <div className="flex flex-col items-center">
                  <div className="h-8 w-px bg-border my-1" />
                  <button onClick={addStep} className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground shadow-sm">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-border bg-card px-6 py-4 rounded-b-xl">
              <Dialog.Close asChild>
                <GhostButton type="button">Cancel</GhostButton>
              </Dialog.Close>
              <PrimaryButton onClick={handleSave}>Activate Workflow</PrimaryButton>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
