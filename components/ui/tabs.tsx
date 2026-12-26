type TabsProps<T extends string> = {
  label: string;
  /** shortLabel: nome curto para o celular, quando o nome não cabe. */
  items: { value: T; label: string; shortLabel?: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

export function Tabs<T extends string>({
  label,
  items,
  value,
  onChange,
  className = "",
}: TabsProps<T>) {
  return (
    <div role="group" aria-label={label} className={`flex gap-7 ${className}`}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className={`type-label cursor-pointer border-b-2 whitespace-nowrap pt-1 pb-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${active ? "border-brand-primary text-text-primary" : "border-transparent text-text-tertiary hover:text-text-secondary"}`}
          >
            {item.shortLabel ? (
              <>
                <span className="lg:hidden">{item.shortLabel}</span>
                <span className="max-lg:hidden">{item.label}</span>
              </>
            ) : (
              item.label
            )}
          </button>
        );
      })}
    </div>
  );
}
