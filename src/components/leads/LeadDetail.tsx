import { useState } from "react";
import { X, Phone, Calendar, FileText, Send, CheckCircle2, MessageCircle, MoreVertical, Building2, Edit } from "lucide-react";
import { GhostButton, WhatsAppButton, StampChip, PrimaryButton } from "../ui-bits";
import { Lead } from "@/lib/mock-data";
import { ActivityLogger } from "./ActivityLogger";
import * as Tabs from "@radix-ui/react-tabs";

export const stageTone = {
  New: "success",
  Contacted: "primary",
  "Site Visit": "warning",
  Negotiation: "brass",
  "Closed Won": "success",
  "Closed Lost": "muted",
} as const;

export function LeadDetail({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-foreground/20 backdrop-blur-sm animate-in fade-in">
      <div className="flex h-full w-full flex-col bg-background shadow-2xl md:w-[600px] animate-in slide-in-from-right">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4 bg-card">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary font-display text-xl text-primary">
              {lead.name[0]}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-lg leading-tight">{lead.name}</h2>
                <StampChip tone={stageTone[lead.stage]}>{lead.stage}</StampChip>
              </div>
              <div className="text-sm text-muted-foreground mt-0.5">{lead.phone}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <GhostButton className="h-9 px-3 text-xs">Convert to Deal</GhostButton>
            <button
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          <Tabs.List className="flex border-b border-border px-2">
            {[
              { id: "chat", label: "WhatsApp" },
              { id: "timeline", label: "Timeline" },
              { id: "info", label: "Lead Info" },
              { id: "deals", label: "Deals" },
            ].map((tab) => (
              <Tabs.Trigger
                key={tab.id}
                value={tab.id}
                className="px-4 py-3 text-sm font-semibold text-muted-foreground outline-none transition-colors hover:text-foreground data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-2px_0_0_currentColor]"
              >
                {tab.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* Chat Tab */}
          <Tabs.Content value="chat" className="flex-1 flex flex-col min-h-0 outline-none data-[state=inactive]:hidden">
            <div className="flex-1 space-y-4 overflow-y-auto bg-[color:oklch(0.96_0.02_85)] p-5">
              {[
                { from: "lead", text: "Hi, is Prestige Lakeside 3BHK still available?", time: "10:42 AM" },
                { from: "me", text: "Yes, A-1204 on the 12th floor. Sharing brochure now.", time: "10:45 AM" },
                { from: "lead", text: "What's the final price?", time: "10:50 AM" },
                { from: "me", text: "₹1.42 Cr all-in incl. GST. Registration cost extra.", time: "11:15 AM" },
                { from: "lead", text: lead.lastMessage, time: "2:30 PM" },
              ].map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : ""}`}>
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                      m.from === "me"
                        ? "rounded-br-sm bg-whatsapp text-whatsapp-foreground"
                        : "rounded-bl-sm bg-card"
                    }`}
                  >
                    <div>{m.text}</div>
                    <div className={`text-[10px] mt-1 text-right ${m.from === "me" ? "text-whatsapp-foreground/80" : "text-muted-foreground"}`}>
                      {m.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border bg-card p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {["Send brochure", "Confirm visit", "Share price"].map((t) => (
                  <button
                    key={t}
                    className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium hover:bg-secondary/70 transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  placeholder="Type a message…"
                  className="min-h-11 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
                />
                <WhatsAppButton className="min-h-11 px-4">
                  <Send className="h-4 w-4" />
                </WhatsAppButton>
              </div>
            </div>
          </Tabs.Content>

          {/* Timeline Tab */}
          <Tabs.Content value="timeline" className="flex-1 flex flex-col min-h-0 outline-none data-[state=inactive]:hidden bg-secondary/10">
            <div className="flex-1 overflow-y-auto p-5">
              <div className="relative space-y-6 before:absolute before:inset-y-0 before:left-[19px] before:w-[2px] before:bg-border">
                {/* Mock timeline events */}
                <div className="relative pl-12">
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-warning text-warning-foreground shadow-sm">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div className="tag-card p-3">
                    <div className="font-semibold text-sm">Site visit scheduled</div>
                    <div className="text-xs text-muted-foreground mt-1">Prestige Lakeside • Tommorrow at 11:00 AM</div>
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2 font-medium">Today • 10:45 AM by Priya</div>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-sm">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="tag-card p-3">
                    <div className="font-semibold text-sm">Outbound Call (4m 12s)</div>
                    <div className="text-xs text-muted-foreground mt-1">Discussed budget constraints. Client prefers Whitefield area. Ready to close this month if price matches.</div>
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2 font-medium">Yesterday • 4:20 PM by You</div>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-muted text-muted-foreground shadow-sm">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="tag-card bg-secondary/30 p-3 shadow-none border-dashed">
                    <div className="font-semibold text-sm">Stage changed to Contacted</div>
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2 font-medium">2 days ago • System</div>
                </div>
              </div>
            </div>
            
            <ActivityLogger />
          </Tabs.Content>

          {/* Info Tab */}
          <Tabs.Content value="info" className="flex-1 overflow-y-auto outline-none data-[state=inactive]:hidden p-5">
            <div className="tag-card divide-y divide-border">
              <div className="p-4 grid grid-cols-2 gap-y-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Source</div>
                  <div className="mt-1 font-medium">{lead.source}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Agent</div>
                  <div className="mt-1 font-medium">{lead.agent || "Unassigned"}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Budget</div>
                  <div className="mt-1 font-medium">{lead.budget || "-"}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Requirements</div>
                  <div className="mt-1 font-medium">{lead.requirement || "-"}</div>
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {lead.notes || "No notes added yet."}
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <GhostButton>
                <Edit className="h-4 w-4" /> Edit details
              </GhostButton>
            </div>
          </Tabs.Content>

          {/* Deals Tab */}
          <Tabs.Content value="deals" className="flex-1 overflow-y-auto outline-none data-[state=inactive]:hidden p-5">
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-secondary/30 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-primary">No deals yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">Convert this lead to a deal once negotiations begin.</p>
              <div className="mt-6">
                <PrimaryButton>Convert to Deal</PrimaryButton>
              </div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
}
