import type { ReactNode } from "react";

type StampTone = "success" | "warning" | "primary" | "muted" | "brass" | "destructive";

const toneClass: Record<StampTone, string> = {
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  primary: "bg-primary text-primary-foreground",
  muted: "bg-muted text-muted-foreground",
  brass: "bg-accent text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground",
};

export function CornerStamp({
  children,
  tone = "success",
}: {
  children: ReactNode;
  tone?: StampTone;
}) {
  return <span className={`corner-stamp ${toneClass[tone]}`}>{children}</span>;
}

export function StampChip({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: StampTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border px-5 py-6 md:px-8">
      <div>
        <h1 className="font-display text-3xl leading-tight text-primary md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function PrimaryButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95 active:translate-y-px ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition hover:bg-secondary ${className}`}
    >
      {children}
    </button>
  );
}

export function WhatsAppButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-whatsapp px-4 text-sm font-semibold text-whatsapp-foreground transition hover:opacity-95 ${className}`}
    >
      {children}
    </button>
  );
}
