import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-50 flex-col gap-1.5 rounded-xl border border-border-default bg-surface-default p-4">
      <span className="type-stat">{value}</span>
      <span className="type-meta text-text-secondary">{label}</span>
    </div>
  );
}

type LinkRowProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

export function LinkRow({ icon: Icon, title, description, href }: LinkRowProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3.5 rounded-xl p-3.5 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-primary"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-link">
        <Icon aria-hidden className="size-4.5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="type-label">{title}</span>
        <span className="type-caption text-text-tertiary">{description}</span>
      </span>
      <ChevronRight aria-hidden className="size-4.5 text-text-tertiary" />
    </Link>
  );
}

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-border-default bg-surface-default px-6 py-14 text-center">
      <span className="flex size-14 items-center justify-center rounded-xl bg-brand-soft text-brand-link">
        <Icon aria-hidden className="size-6" />
      </span>
      <h2 className="type-medium">{title}</h2>
      <p className="max-w-sm text-text-secondary">{description}</p>
      {action}
    </div>
  );
}
