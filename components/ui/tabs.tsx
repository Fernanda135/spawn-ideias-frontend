type TabsProps<T extends string> = {
  label: string;
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** Alterna a ordenação ou o recorte de uma mesma lista. */
export function Tabs<T extends string>({
  label,
  items,
  value,
  onChange,
}: TabsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-7">
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className={`type-label cursor-pointer border-b-2 pt-1 pb-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${active ? "border-brand-primary text-text-primary" : "border-transparent text-text-tertiary hover:text-text-secondary"}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
