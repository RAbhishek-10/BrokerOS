import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Plus,
  Search,
  Users
} from "lucide-react";
import {
  PageHeader,
  PrimaryButton,
  StampChip,
} from "@/components/ui-bits";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockClient } from "@/lib/mock-client";
import { LeadFormModal } from "@/components/leads/LeadFormModal";
import { LeadDetail, stageTone } from "@/components/leads/LeadDetail";
import { LeadRowSkeleton } from "@/components/ui/SkeletonCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { type Lead, type LeadStage } from "@/lib/mock-data";

export const Route = createFileRoute("/leads")({
  component: LeadsPage,
  head: () => ({
    meta: [
      { title: "Leads — BrokerOS" },
      {
        name: "description",
        content: "Every lead, every conversation, one inbox — with follow-ups that never slip.",
      },
    ],
  }),
});

const SOURCES = ["All", "Portal", "Website", "WhatsApp", "Manual"] as const;

function scoreTone(n: number) {
  if (n >= 80) return "bg-success text-success-foreground";
  if (n >= 60) return "bg-accent text-accent-foreground";
  return "bg-warning text-warning-foreground";
}

function LeadsPage() {
  const [view, setView] = useState<"list" | "pipeline">("list");
  const [source, setSource] = useState<(typeof SOURCES)[number]>("All");
  const [search, setSearch] = useState("");
  const [openLead, setOpenLead] = useState<Lead | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: mockClient.getLeads,
  });

  const stageMutation = useMutation({
    mutationFn: ({ id, stage }: { id: string; stage: LeadStage }) => mockClient.updateLeadStage(id, stage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
  });

  const filtered = leads.filter((l) => {
    if (source !== "All" && l.source !== source) return false;
    if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.phone.includes(search)) return false;
    return true;
  });

  return (
    <>
      <PageHeader
        title="Leads"
        subtitle="Every conversation, every stage — one inbox."
        actions={
          <>
            <PrimaryButton onClick={() => setIsFormOpen(true)}>
              <Plus className="h-4 w-4" /> Add Lead
            </PrimaryButton>
          </>
        }
      />

      {/* Filter + view toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[200px] max-w-sm hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search leads…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SOURCES.map((s) => (
              <button
                key={s}
                onClick={() => setSource(s)}
                className={`min-h-9 rounded-full px-3 text-xs font-semibold transition ${
                  source === s
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground/70 hover:bg-secondary/70"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex rounded-md border border-border bg-card p-0.5 text-xs font-semibold">
          {(["list", "pipeline"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`min-h-9 rounded px-3 capitalize transition ${
                view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {v} view
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="mx-5 mb-8 space-y-2 md:mx-8">
          {[1, 2, 3, 4, 5].map(i => <LeadRowSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState 
          icon={Users} 
          title="No leads found" 
          description="Add a new lead or clear your filters."
          primaryAction={{ label: "Add Lead", onClick: () => setIsFormOpen(true) }}
          className="mx-5 md:mx-8 my-8"
        />
      ) : view === "list" ? (
        <ul className="mx-5 mb-8 space-y-2 md:mx-8">
          {filtered.map((l) => (
            <li
              key={l.id}
              className="tag-card tag-card-hover relative flex items-center gap-4 px-4 py-4"
            >
              <div 
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-secondary font-semibold text-primary"
                onClick={() => setOpenLead(l)}
              >
                {l.name[0]}
              </div>
              <div className="min-w-0 flex-1 cursor-pointer" onClick={() => setOpenLead(l)}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-xs text-muted-foreground">{l.phone}</span>
                  <StampChip tone={stageTone[l.stage]}>{l.stage}</StampChip>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    · {l.source}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-muted-foreground">{l.lastMessage}</p>
                {l.followUpDue && (
                  <div
                    className={`mt-1 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      l.followUpDue === "overdue" ? "text-warning" : "text-primary"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        l.followUpDue === "overdue" ? "bg-warning" : "bg-primary"
                      }`}
                    />
                    {l.followUpDue === "overdue" ? "Follow-up overdue" : "Due today"}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-4 shrink-0">
                <select 
                  value={l.stage}
                  onChange={(e) => stageMutation.mutate({ id: l.id, stage: e.target.value as LeadStage })}
                  className={`hidden sm:block h-8 rounded-md border border-input bg-background px-2 text-xs font-medium outline-none focus:ring-2 focus:ring-primary/40 ${stageMutation.isPending ? 'opacity-50' : ''}`}
                >
                  {Object.keys(stageTone).map(stage => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>

                <div
                  className={`hidden h-8 min-w-10 items-center justify-center rounded-md px-2 text-xs font-bold tabular-nums sm:flex ${scoreTone(l.score)}`}
                >
                  {l.score}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-5 mb-8 flex gap-3 overflow-x-auto pb-4 md:mx-8 scrollbar-hide snap-x">
          {(Object.keys(stageTone) as LeadStage[]).map(
            (stage) => {
              const col = filtered.filter((l) => l.stage === stage);
              return (
                <div key={stage} className="min-w-[280px] shrink-0 snap-start rounded-xl bg-secondary/50 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <StampChip tone={stageTone[stage]}>{stage}</StampChip>
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                      {col.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {col.map((l) => (
                      <div
                        key={l.id}
                        className="tag-card p-3 relative group"
                      >
                        <div className="cursor-pointer" onClick={() => setOpenLead(l)}>
                          <div className="flex justify-between items-start">
                            <div className="text-sm font-semibold">{l.name}</div>
                            <div className={`h-5 min-w-7 flex items-center justify-center rounded px-1 text-[10px] font-bold tabular-nums ${scoreTone(l.score)}`}>
                              {l.score}
                            </div>
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">{l.phone}</div>
                          <div className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                            {l.lastMessage}
                          </div>
                        </div>
                        
                        <div className="mt-3 pt-2 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity">
                          <select 
                            value={l.stage}
                            onChange={(e) => stageMutation.mutate({ id: l.id, stage: e.target.value as LeadStage })}
                            className="h-7 w-full rounded border border-input bg-background px-2 text-[10px] outline-none"
                          >
                            {Object.keys(stageTone).map(s => (
                              <option key={s} value={s}>Move to {s}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                    {col.length === 0 && (
                      <div className="rounded-lg border-2 border-dashed border-border py-8 text-center text-xs text-muted-foreground">
                        No leads
                      </div>
                    )}
                  </div>
                </div>
              );
            },
          )}
        </div>
      )}

      <LeadFormModal open={isFormOpen} onOpenChange={setIsFormOpen} />
      {openLead && <LeadDetail lead={openLead} onClose={() => setOpenLead(null)} />}
    </>
  );
}
