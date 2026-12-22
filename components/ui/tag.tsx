import type { ReactNode } from "react";
import { CATEGORY_LABELS } from "@/lib/types";
import type { Category } from "@/lib/types";

const TONES = {
  idea: "bg-category-idea-bg text-category-idea",
  update: "bg-category-update-bg text-category-update",
  complaint: "bg-category-complaint-bg text-category-complaint",
  neutral: "bg-surface-subtle text-text-secondary",
  developer: "bg-brand-developer-tag text-brand-on-soft",
  player: "bg-surface-muted text-text-secondary",
};

type TagProps = { tone?: keyof typeof TONES; children: ReactNode };

export function Tag({ tone = "neutral", children }: TagProps) {
  return (
    <span
      className={`type-meta inline-flex w-fit items-center rounded-md px-2 py-0.5 whitespace-nowrap ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export function CategoryTag({ category }: { category: Category }) {
  return <Tag tone={category}>{CATEGORY_LABELS[category]}</Tag>;
}
