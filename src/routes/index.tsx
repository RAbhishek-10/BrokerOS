import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { MessageCircle, Plus, Phone, ChevronRight, TrendingUp, Sparkles } from "lucide-react";
import { CornerStamp, PrimaryButton, WhatsAppButton, GhostButton } from "@/components/ui-bits";
import { useQuery } from "@tanstack/react-query";
import { mockClient } from "@/lib/mock-client";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { useTenant } from "@/lib/tenant-context";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Home — BrokerOS" },
      {
        name: "description",
        content:
          "Your daily broker workspace: today's follow-ups, live pipeline, and network earnings at a glance.",
      },
    ],
  }),
});

const stats = [
  { label: "New leads today", value: "7" },
  { label: "Site visits scheduled", value: "3" },
  { label: "Deals in negotiation", value: "5" },
  {
    label: "Network earnings · this month",
    value: "₹18,450",
    accent: true,
    trend: "+22%",
  },
];

const pipeline = [
  { stage: "New", count: 12 },
  { stage: "Contacted", count: 18 },
  { stage: "Site Visit", count: 6 },
  { stage: "Negotiation", count: 5 },
  { stage: "Closed Won", count: 3 },
];

function Dashboard() {
  const { config } = useTenant();
  const navigate = useNavigate();

  const { data: leads, isLoading: leadsLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: mockClient.getLeads,
  });

  const { data: activities, isLoading: actsLoading } = useQuery({
    queryKey: ["activities"],
    queryFn: mockClient.getActivities,
  });

  // Derived "Today's Focus" from leads
  const focus = leads
    ? leads
        .filter((l) => l.followUpDue === "today" || l.followUpDue === "overdue" || l.stage === "New")
        .slice(0, 5)
    : [];

  return (
    <div className="mx-auto max-w-6xl">
      {/* Top greeting bar */}
      <header className="flex items-center justify-between gap-4 px-5 pt-8 md:px-8">
        <div>
          <h1 className="font-display text-3xl leading-tight text-primary md:text-4xl">
            Good morning, Rakesh
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Friday, 3 July · 5 people waiting to hear back from you.
          </p>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <GhostButton>
            <MessageCircle className="h-4 w-4" />
            Inbox
            <span className="ml-1 rounded-full bg-warning px-1.5 text-[10px] font-bold text-warning-foreground">
              4
            </span>
          </GhostButton>
          <GhostButton onClick={() => navigate({ to: "/leads" })}>
            <Plus className="h-4 w-4" /> Lead
          </GhostButton>
          <PrimaryButton onClick={() => navigate({ to: "/properties" })}>
            <Plus className="h-4 w-4" /> Property
          </PrimaryButton>
        </div>
      </header>

      {/* Copilot Widget */}
      <section className="mt-8 px-5 md:px-8">
        <div className="rounded-xl border border-[color:var(--accent)]/30 bg-accent/5 p-5 md:p-6 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--brass)] mb-3">
            <Sparkles className="h-4 w-4" /> Copilot Suggestion
          </div>
          <h2 className="font-display text-xl text-primary mb-2">You have 2 overdue follow-ups.</h2>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Rahul Sharma and Meera Iyer were supposed to be contacted yesterday. Calling them now has a 40% higher chance of re-engagement before the weekend.
          </p>
          <div className="mt-4 flex gap-3">
            <PrimaryButton className="h-9 px-4 text-xs">Call Rahul</PrimaryButton>
            <GhostButton className="h-9 px-4 text-xs bg-background">View all tasks</GhostButton>
          </div>
        </div>
      </section>

      {/* Today's Focus */}
      <section className="mt-8 px-5 md:px-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-xl text-primary">Today's focus</h2>
          <Link to="/leads" className="text-xs font-semibold text-primary hover:underline">
            View all leads →
          </Link>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
          {leadsLoading
            ? [1, 2, 3].map((i) => <SkeletonCard key={i} className="w-[280px] shrink-0 snap-start md:w-[320px]" />)
            : focus.map((f) => (
                <article
                  key={f.id}
                  onClick={() => navigate({ to: "/leads" })}
                  className="tag-card tag-card-hover relative w-[280px] shrink-0 snap-start p-4 md:w-[320px]"
                >
                  <CornerStamp tone={f.followUpDue === "overdue" ? "warning" : "primary"}>
                    {f.stage}
                  </CornerStamp>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-semibold text-primary">
                      {f.name[0]}
                    </div>
                    <div className="font-semibold">{f.name}</div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{f.lastMessage}</p>
                  <div className="mt-4 flex gap-2">
                    <GhostButton className="min-h-10 flex-1 px-3 text-xs" onClick={(e) => e.stopPropagation()}>
                      <Phone className="h-3.5 w-3.5" /> Call
                    </GhostButton>
                    <WhatsAppButton className="min-h-10 flex-1 px-3 text-xs" onClick={(e) => e.stopPropagation()}>
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </WhatsAppButton>
                  </div>
                </article>
              ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-2 gap-3 px-5 md:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.label} className="tag-card p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div
              className={`mt-2 font-display tabular-nums ${
                s.accent ? "text-3xl text-[color:var(--brass)]" : "text-2xl text-primary"
              }`}
            >
              {s.value}
            </div>
            {s.trend && (
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-success">
                <TrendingUp className="h-3 w-3" /> {s.trend} vs last month
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Pipeline */}
      <section className="mt-8 px-5 md:px-8">
        <h2 className="mb-3 font-display text-xl text-primary">Pipeline snapshot</h2>
        <div className="flex flex-wrap gap-2">
          {pipeline.map((p, i) => (
            <Link
              key={p.stage}
              to="/leads"
              className="tag-card tag-card-hover flex items-center gap-3 px-4 py-2.5"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {i + 1}. {p.stage}
              </span>
              <span className="tabular-nums text-lg font-semibold text-primary">{p.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Activity */}
      <section className="mt-8 px-5 pb-16 md:px-8">
        <h2 className="mb-3 font-display text-xl text-primary">Recent activity</h2>
        <ul className="tag-card divide-y divide-border">
          {actsLoading ? (
             <div className="p-4 space-y-3">
               <div className="h-4 w-full animate-pulse rounded bg-secondary" />
               <div className="h-4 w-3/4 animate-pulse rounded bg-secondary" />
               <div className="h-4 w-full animate-pulse rounded bg-secondary" />
             </div>
          ) : activities?.map((a) => (
            <li key={a.id} className="flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">
                {a.who[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm">
                  <span className="font-semibold">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>
                </div>
              </div>
              <div className="whitespace-nowrap text-xs text-muted-foreground">{a.when}</div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
