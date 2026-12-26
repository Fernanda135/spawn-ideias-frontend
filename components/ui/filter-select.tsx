import { ChevronDown } from "lucide-react";
import type { SelectOption } from "./select-field";

type FilterSelectProps = {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  /** Sem a opção vazia (o rótulo): para ordenações, que sempre têm valor. */
  required?: boolean;
  className?: string;
};

export function FilterSelect({
  label,
  options,
  value,
  onChange,
  required = false,
  className = "",
}: FilterSelectProps) {
  // Ordenação não é filtro: não ganha o destaque de "filtro ativo".
  const active = !required && value !== "";
  return (
    <span
      className={`relative inline-flex ${active ? "text-brand-on-soft" : "text-text-secondary"} ${className}`}
    >
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`type-meta field-sizing-content min-h-8.5 cursor-pointer appearance-none rounded-[10px] border pr-8 pl-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${active ? "border-transparent bg-brand-soft" : "border-border-strong bg-surface-default"}`}
      >
        {!required && <option value="">{label}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2"
      />
    </span>
  );
}
