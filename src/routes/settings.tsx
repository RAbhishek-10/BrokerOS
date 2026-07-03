import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building,
  Users,
  MessageCircle,
  Globe,
  CreditCard,
  Bell,
  Shield,
  Check,
  Copy,
  Upload,
} from "lucide-react";
import { PageHeader, PrimaryButton, GhostButton, StampChip } from "@/components/ui-bits";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({
    meta: [
      { title: "Settings — BrokerOS" },
      { name: "description", content: "Configure BrokerOS: team, WhatsApp, website, billing." },
    ],
  }),
});

const SECTIONS = [
  { id: "profile", label: "Profile & Branding", icon: Building },
  { id: "team", label: "Team & Roles", icon: Users },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { id: "website", label: "White-Label Site", icon: Globe },
  { id: "billing", label: "Subscription & Billing", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Data & Privacy", icon: Shield },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

function SettingsPage() {
  const [active, setActive] = useState<SectionId>("profile");

  return (
    <>
      <PageHeader title="Settings" subtitle="Set it once — it stays out of your way." />

      <div className="grid gap-6 px-5 pb-16 md:grid-cols-[220px_1fr] md:px-8">
        {/* Nav */}
        <aside>
          {/* Mobile: horizontal scroll */}
          <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-2 md:hidden">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold ${
                  active === s.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground/70"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          {/* Desktop: vertical */}
          <nav className="hidden md:block">
            {SECTIONS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActive(id)}
                className={`mb-1 flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm font-medium transition ${
                  active === id ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0">
          {active === "profile" && <ProfileSection />}
          {active === "team" && <TeamSection />}
          {active === "whatsapp" && <WhatsAppSection />}
          {active === "website" && <WebsiteSection />}
          {active === "billing" && <BillingSection />}
          {active === "notifications" && <NotificationsSection />}
          {active === "privacy" && <PrivacySection />}
        </div>
      </div>
    </>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="tag-card p-5 md:p-6">{children}</div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      {children}
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/40 ${props.className ?? ""}`}
    />
  );
}

function ProfileSection() {
  return (
    <Card>
      <h2 className="font-display text-2xl text-primary">Profile & Branding</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        These show up on your invoices, WhatsApp templates, and public site.
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Logo
          </div>
          <div className="flex h-32 items-center justify-center rounded-md border-2 border-dashed border-border bg-secondary/30 text-sm text-muted-foreground">
            <div className="text-center">
              <Upload className="mx-auto h-6 w-6" />
              <div className="mt-1">Drop logo here</div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <Field label="Firm name">
            <Input defaultValue="Sharma Realty" />
          </Field>
          <Field label="Your subdomain">
            <div className="flex items-center gap-2">
              <Input readOnly defaultValue="sharma-realty.brokeros.in" />
              <GhostButton className="px-3">
                <Copy className="h-4 w-4" />
              </GhostButton>
            </div>
          </Field>
          <div className="flex gap-3">
            <Field label="Primary">
              <div className="flex h-11 w-full items-center gap-2 rounded-md border border-input bg-background px-3">
                <span className="h-5 w-5 rounded bg-primary" />
                <span className="text-sm font-mono">#1B3A4B</span>
              </div>
            </Field>
            <Field label="Accent">
              <div className="flex h-11 w-full items-center gap-2 rounded-md border border-input bg-background px-3">
                <span className="h-5 w-5 rounded bg-accent" />
                <span className="text-sm font-mono">#C08A2E</span>
              </div>
            </Field>
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <PrimaryButton>Save changes</PrimaryButton>
      </div>
    </Card>
  );
}

function TeamSection() {
  const team = [
    { name: "Rakesh Sharma", email: "rakesh@sharmarealty.in", role: "Owner" },
    { name: "Priya K.", email: "priya@sharmarealty.in", role: "Agent" },
    { name: "Ajay N.", email: "ajay@sharmarealty.in", role: "Agent" },
    { name: "Sunita M.", email: "sunita@sharmarealty.in", role: "Admin" },
  ];
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl text-primary">Team & Roles</h2>
          <p className="mt-1 text-sm text-muted-foreground">4 of 10 seats used on your plan.</p>
        </div>
        <PrimaryButton>Invite member</PrimaryButton>
      </div>
      <ul className="mt-6 divide-y divide-border">
        {team.map((m) => (
          <li key={m.email} className="flex items-center gap-3 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-semibold text-primary">
              {m.name[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold">{m.name}</div>
              <div className="truncate text-xs text-muted-foreground">{m.email}</div>
            </div>
            <select
              defaultValue={m.role}
              className="h-10 rounded-md border border-input bg-background px-2 text-sm"
            >
              <option>Owner</option>
              <option>Admin</option>
              <option>Agent</option>
            </select>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-md bg-secondary/40 p-3 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">Owner</span> sees everything, including
        billing. <span className="font-semibold text-foreground">Admin</span> manages team and
        properties. <span className="font-semibold text-foreground">Agent</span> works their own
        assigned leads only.
      </div>
    </Card>
  );
}

function WhatsAppSection() {
  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground">
              <Check className="h-6 w-6" strokeWidth={3} />
            </div>
            <div>
              <div className="font-semibold">Connected as +91 98450 12345</div>
              <div className="text-xs text-muted-foreground">
                Business API · verified · session healthy
              </div>
            </div>
          </div>
          <GhostButton>Reconnect</GhostButton>
        </div>
      </Card>
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg text-primary">Template messages</h3>
          <PrimaryButton className="min-h-10 px-3 text-xs">Add template</PrimaryButton>
        </div>
        <ul className="divide-y divide-border">
          {[
            { name: "Site visit confirmation", status: "Approved" as const },
            { name: "Brochure share", status: "Approved" as const },
            { name: "Follow-up nudge", status: "Pending" as const },
          ].map((t) => (
            <li key={t.name} className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">
                  "Hi {"{name}"}, confirming your visit to {"{project}"} at {"{time}"}."
                </div>
              </div>
              <StampChip tone={t.status === "Approved" ? "success" : "warning"}>
                {t.status}
              </StampChip>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function WebsiteSection() {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
      <Card>
        <h3 className="font-display text-lg text-primary">Controls</h3>
        {[
          { label: "Show testimonials", on: true },
          { label: "Show co-broking badge", on: true },
          { label: "Show reels & videos", on: false },
          { label: "Show contact WhatsApp CTA", on: true },
        ].map((c) => (
          <label key={c.label} className="mt-3 flex items-center justify-between rounded-md border border-border p-3">
            <span className="text-sm">{c.label}</span>
            <span
              className={`relative h-6 w-11 rounded-full ${
                c.on ? "bg-success" : "bg-muted"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition ${
                  c.on ? "left-5" : "left-0.5"
                }`}
              />
            </span>
          </label>
        ))}
      </Card>
      <Card>
        <h3 className="font-display text-lg text-primary">Live preview</h3>
        <div className="mt-3 aspect-[4/3] rounded-md border border-border bg-gradient-to-br from-secondary to-background p-6">
          <div className="text-xs font-semibold uppercase tracking-widest text-[color:var(--brass)]">
            sharma-realty.brokeros.in
          </div>
          <div className="mt-2 font-display text-2xl text-primary">Sharma Realty</div>
          <div className="mt-1 text-xs text-muted-foreground">
            Premium homes across East Bengaluru
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[4/3] rounded-md bg-card shadow-sm" />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function BillingSection() {
  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Current plan
            </div>
            <div className="mt-1 font-display text-3xl text-primary">Growth</div>
            <div className="text-sm text-muted-foreground">
              ₹2,499 / month · renews 12 Aug 2026
            </div>
          </div>
          <div className="flex gap-2">
            <GhostButton>Downgrade</GhostButton>
            <PrimaryButton>Upgrade</PrimaryButton>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Agent seats</span>
            <span className="font-semibold tabular-nums">4 / 10</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-2/5 rounded-full bg-primary" />
          </div>
        </div>
      </Card>
      <Card>
        <h3 className="mb-3 font-display text-lg text-primary">Invoice history</h3>
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="pb-2 text-left font-semibold">Date</th>
              <th className="pb-2 text-left font-semibold">Amount</th>
              <th className="pb-2 text-left font-semibold">Status</th>
              <th />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { d: "12 Jun 2026", a: "₹2,499", s: "Paid" },
              { d: "12 May 2026", a: "₹2,499", s: "Paid" },
              { d: "12 Apr 2026", a: "₹2,499", s: "Paid" },
            ].map((r) => (
              <tr key={r.d}>
                <td className="py-2.5">{r.d}</td>
                <td className="py-2.5 tabular-nums">{r.a}</td>
                <td className="py-2.5">
                  <StampChip tone="success">{r.s}</StampChip>
                </td>
                <td className="py-2.5 text-right text-xs font-semibold text-primary">Download</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function NotificationsSection() {
  const rows = ["New lead", "Follow-up due", "Deal closed", "Co-broking request"];
  const cols = ["In-app", "WhatsApp", "Email"];
  return (
    <Card>
      <h2 className="font-display text-2xl text-primary">Notifications</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Pick where each thing pings you. Fewer channels = fewer interruptions.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wider text-muted-foreground">
              <th className="pb-3 text-left font-semibold">Event</th>
              {cols.map((c) => (
                <th key={c} className="pb-3 text-center font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r}>
                <td className="py-3 font-medium">{r}</td>
                {cols.map((c) => {
                  const on = !(r === "New lead" && c === "Email");
                  return (
                    <td key={c} className="py-3 text-center">
                      <span
                        className={`inline-block h-6 w-11 rounded-full ${on ? "bg-success" : "bg-muted"} relative align-middle`}
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition ${
                            on ? "left-5" : "left-0.5"
                          }`}
                        />
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function PrivacySection() {
  return (
    <Card>
      <h2 className="font-display text-2xl text-primary">Data & Privacy</h2>
      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border p-4">
          <div>
            <div className="font-semibold">Export my data</div>
            <div className="text-xs text-muted-foreground">
              Full CSV export of leads, properties, and activity. Emailed within 15 minutes.
            </div>
          </div>
          <PrimaryButton>Export</PrimaryButton>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border p-4">
          <div>
            <div className="font-semibold">Audit log</div>
            <div className="text-xs text-muted-foreground">
              Every action by every team member, timestamped. Owner-only.
            </div>
          </div>
          <GhostButton>Open log</GhostButton>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-destructive/40 bg-destructive/5 p-4">
          <div>
            <div className="font-semibold text-destructive">Request deletion</div>
            <div className="text-xs text-muted-foreground">
              Removes your workspace after a 30-day cool-down period.
            </div>
          </div>
          <GhostButton className="border-destructive/60 text-destructive">Request</GhostButton>
        </div>
      </div>
    </Card>
  );
}
