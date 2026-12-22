import { CATEGORY_LABELS } from "@/lib/types";
import type { Category } from "@/lib/types";

const DESCRIPTIONS: Record<Category, string> = {
  idea: "Não precisa de jogo cadastrado",
  update: "Para um jogo já cadastrado",
  complaint: "Para um jogo já cadastrado",
};

const CHECKED: Record<Category, string> = {
  idea: "has-checked:border-category-idea has-checked:bg-category-idea-bg has-checked:ring-category-idea [&:has(:checked)_[data-label]]:text-category-idea",
  update:
    "has-checked:border-category-update has-checked:bg-category-update-bg has-checked:ring-category-update [&:has(:checked)_[data-label]]:text-category-update",
  complaint:
    "has-checked:border-category-complaint has-checked:bg-category-complaint-bg has-checked:ring-category-complaint [&:has(:checked)_[data-label]]:text-category-complaint",
};

const ORDER: Category[] = ["update", "complaint", "idea"];

type CategoryPickerProps = {
  name: string;
  defaultValue?: Category;
  onChange?: (category: Category) => void;
};

export function CategoryPicker({
  name,
  defaultValue,
  onChange,
}: CategoryPickerProps) {
  return (
    <fieldset>
      <legend className="type-label mb-2">Categoria</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {ORDER.map((category) => (
          <label
            key={category}
            className={`flex cursor-pointer flex-col gap-1 rounded-xl border border-border-strong bg-surface-default px-3.5 py-3 ring-inset has-checked:ring-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary ${CHECKED[category]}`}
          >
            <span data-label className="type-label flex items-center gap-2">
              <input
                type="radio"
                name={name}
                value={category}
                defaultChecked={category === defaultValue}
                onChange={() => onChange?.(category)}
                className="size-3.5 shrink-0 appearance-none rounded-full border-[1.5px] border-text-tertiary outline-none checked:border-[4.5px] checked:border-current"
              />
              {CATEGORY_LABELS[category]}
            </span>
            <span className="type-meta text-text-secondary">
              {DESCRIPTIONS[category]}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
