import { Check, X, Building2 } from "lucide-react";
import { PrimaryButton, GhostButton } from "../ui-bits";

const invites = [
  { id: 1, name: "Nexus Realty", agent: "Samir K.", properties: 42, location: "Bangalore South" },
  { id: 2, name: "Urban Spaces", agent: "Anita B.", properties: 18, location: "Whitefield" }
];

export function NetworkInvites() {
  if (invites.length === 0) return null;

  return (
    <div className="mb-6 space-y-3">
      <h3 className="font-display text-lg text-primary">Pending Invites</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {invites.map(invite => (
          <div key={invite.id} className="tag-card p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">{invite.name}</div>
                  <div className="text-xs text-muted-foreground">{invite.agent}</div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-4 text-xs font-medium text-muted-foreground">
              <div>{invite.properties} Shared Units</div>
              <div>•</div>
              <div>{invite.location}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <PrimaryButton className="h-8 flex-1 text-xs">Accept</PrimaryButton>
              <GhostButton className="h-8 flex-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive">Decline</GhostButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
