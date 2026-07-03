import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Zap, MessageSquare, AlertCircle } from "lucide-react";
import { PageHeader, PrimaryButton, GhostButton, StampChip } from "@/components/ui-bits";
import { TemplateEditor } from "@/components/automation/TemplateEditor";
import { WorkflowBuilder } from "@/components/automation/WorkflowBuilder";
import { CommunicationLog } from "@/components/automation/CommunicationLog";
import { WhatsAppWizard } from "@/components/automation/WhatsAppWizard";

export const Route = createFileRoute("/automation")({
  component: AutomationPage,
  head: () => ({
    meta: [{ title: "Automation — BrokerOS" }],
  }),
});

function AutomationPage() {
  const [activeTab, setActiveTab] = useState<"workflows" | "templates" | "logs">("workflows");
  
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false);
  const [isWaWizardOpen, setIsWaWizardOpen] = useState(false);

  // Mock checking if WhatsApp is connected
  const isWaConnected = false;

  return (
    <>
      <PageHeader
        title="Automation"
        subtitle="Workflows and templates that follow up while you sleep."
        actions={
          activeTab === "workflows" ? (
            <PrimaryButton onClick={() => setIsWorkflowModalOpen(true)}>
              <Plus className="h-4 w-4" /> New Workflow
            </PrimaryButton>
          ) : activeTab === "templates" ? (
            <PrimaryButton onClick={() => setIsTemplateModalOpen(true)}>
              <Plus className="h-4 w-4" /> New Template
            </PrimaryButton>
          ) : null
        }
      />

      <div className="border-b border-border bg-card px-5 md:px-8">
        <div className="flex gap-6 -mb-px">
          {[
            { id: "workflows", label: "Workflows" },
            { id: "templates", label: "Message Templates" },
            { id: "logs", label: "Communication Log" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`border-b-2 py-4 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-8 md:px-8 space-y-6">
        
        {/* Connection Warning */}
        {!isWaConnected && activeTab !== "logs" && (
           <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-warning/30 bg-warning/5 p-4 md:p-5">
             <div className="flex items-start gap-3">
               <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
               <div>
                 <h4 className="font-semibold text-warning-foreground">WhatsApp API not connected</h4>
                 <p className="text-sm text-muted-foreground mt-1">To use automated WhatsApp workflows and templates, connect your business number.</p>
               </div>
             </div>
             <GhostButton onClick={() => setIsWaWizardOpen(true)} className="shrink-0 border-warning/30 bg-background text-warning-foreground hover:bg-warning/10">
               Connect WhatsApp
             </GhostButton>
           </div>
        )}

        {activeTab === "workflows" && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
             {[
               { name: "New Lead Welcome", trigger: "Lead Stage: New", actionCount: 2, status: "Active" },
               { name: "Site Visit Reminder", trigger: "24h before Visit", actionCount: 1, status: "Active" },
               { name: "Cold Lead Re-engagement", trigger: "Idle for 14 days", actionCount: 3, status: "Paused" },
             ].map(w => (
               <div key={w.name} className="tag-card tag-card-hover p-5">
                 <div className="flex items-start justify-between">
                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                     <Zap className="h-5 w-5" />
                   </div>
                   <StampChip tone={w.status === "Active" ? "success" : "muted"}>{w.status}</StampChip>
                 </div>
                 <h3 className="font-display text-lg mt-4 font-semibold">{w.name}</h3>
                 <div className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                   <div className="flex items-center gap-2"><span className="font-semibold text-foreground">Trigger:</span> {w.trigger}</div>
                   <div className="flex items-center gap-2"><span className="font-semibold text-foreground">Actions:</span> {w.actionCount} steps</div>
                 </div>
               </div>
             ))}
          </div>
        )}

        {activeTab === "templates" && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
               { name: "Brochure Share", channel: "WhatsApp", status: "Approved", text: "Hi {name}, attaching the brochure for {project}..." },
               { name: "Visit Confirmation", channel: "WhatsApp", status: "Approved", text: "Confirming your visit to {project} tomorrow." },
               { name: "Post-Visit Follow-up", channel: "WhatsApp", status: "Pending Approval", text: "How did you like the property? Let me know..." },
               { name: "Monthly Newsletter", channel: "Email", status: "Ready", text: "Check out this month's top premium properties..." },
             ].map(t => (
               <div key={t.name} className="tag-card p-5 cursor-pointer hover:border-primary/40 transition-colors" onClick={() => setIsTemplateModalOpen(true)}>
                 <div className="flex items-start justify-between">
                   <div className="font-semibold">{t.name}</div>
                   <StampChip tone={t.status === "Approved" || t.status === "Ready" ? "success" : "warning"}>{t.status}</StampChip>
                 </div>
                 <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                   {t.channel === "WhatsApp" ? <MessageSquare className="h-3.5 w-3.5 text-whatsapp" /> : null}
                   {t.channel}
                 </div>
                 <div className="mt-4 rounded-md bg-secondary/50 p-3 text-sm text-muted-foreground line-clamp-3">
                   {t.text}
                 </div>
               </div>
             ))}
          </div>
        )}

        {activeTab === "logs" && (
          <CommunicationLog />
        )}
      </div>

      <TemplateEditor open={isTemplateModalOpen} onOpenChange={setIsTemplateModalOpen} />
      <WorkflowBuilder open={isWorkflowModalOpen} onOpenChange={setIsWorkflowModalOpen} />
      <WhatsAppWizard open={isWaWizardOpen} onOpenChange={setIsWaWizardOpen} />
    </>
  );
}
