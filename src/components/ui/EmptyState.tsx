import { type LucideIcon } from "lucide-react";
import { PrimaryButton, GhostButton } from "../ui-bits";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  primaryAction,
  secondaryAction,
  className = "",
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-secondary/30 p-10 text-center ${className}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-primary">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>
      
      {(primaryAction || secondaryAction) && (
        <div className="mt-6 flex items-center justify-center gap-3">
          {secondaryAction && (
            <GhostButton onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </GhostButton>
          )}
          {primaryAction && (
            <PrimaryButton onClick={primaryAction.onClick}>
              {primaryAction.label}
            </PrimaryButton>
          )}
        </div>
      )}
    </div>
  );
}
