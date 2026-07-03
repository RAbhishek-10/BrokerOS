import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { MessageSquare, X, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { PrimaryButton, WhatsAppButton, GhostButton } from "../ui-bits";

export function WhatsAppWizard({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(s => s + 1);
    }, 1500);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" />
        <Dialog.Content className="glass-panel fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl p-0 shadow-2xl">
          <div className="relative overflow-hidden rounded-t-xl bg-whatsapp p-8 text-whatsapp-foreground">
             <Dialog.Close asChild>
                <button className="absolute right-4 top-4 rounded-full p-2 hover:bg-white/20">
                  <X className="h-5 w-5" />
                </button>
             </Dialog.Close>
             <div className="flex items-center gap-4">
               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-whatsapp shadow-lg">
                 <MessageSquare className="h-8 w-8" fill="currentColor" />
               </div>
               <div>
                 <Dialog.Title className="font-display text-2xl font-semibold">
                   Connect WhatsApp API
                 </Dialog.Title>
                 <Dialog.Description className="text-white/80 mt-1 text-sm">
                   Automate messaging directly from your business number.
                 </Dialog.Description>
               </div>
             </div>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Before we begin, ensure you have access to your business phone number to receive an OTP. This number should not be currently registered with the regular WhatsApp app.
                </p>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone Number</label>
                  <div className="flex rounded-md border border-input bg-background shadow-sm focus-within:ring-2 focus-within:ring-primary/40">
                    <span className="flex items-center border-r border-input bg-secondary/50 px-3 text-sm text-muted-foreground">+91</span>
                    <input type="tel" className="h-11 w-full bg-transparent px-3 text-sm outline-none" placeholder="98765 43210" />
                  </div>
                </div>
                <WhatsAppButton className="w-full h-12 text-base" onClick={handleNext} disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Send OTP"}
                </WhatsAppButton>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 text-center">
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit verification code sent to your number.
                </p>
                <div className="flex justify-center gap-2">
                   {[1,2,3,4,5,6].map(i => (
                     <input key={i} className="h-12 w-10 rounded-md border border-input bg-background text-center text-lg font-mono font-semibold outline-none focus:ring-2 focus:ring-primary/40" maxLength={1} defaultValue={i === 1 ? "4" : ""} />
                   ))}
                </div>
                <PrimaryButton className="w-full h-12 text-base" onClick={handleNext} disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Verify & Connect"}
                </PrimaryButton>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in zoom-in-95 text-center flex flex-col items-center py-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/20 text-success mb-2">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-primary">Connected Successfully!</h3>
                <p className="text-sm text-muted-foreground">
                  Your WhatsApp Business API is now active. You can start creating templates and workflows.
                </p>
                <Dialog.Close asChild>
                  <PrimaryButton className="mt-4">
                    Go to Templates <ArrowRight className="ml-2 h-4 w-4" />
                  </PrimaryButton>
                </Dialog.Close>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
