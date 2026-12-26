import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { Field } from "./field";
import type { FieldProps } from "./field";

export type SelectOption = { value: string; label: string };

type SelectFieldProps = FieldProps &
  Omit<ComponentProps<"select">, "id" | "className" | "children"> & {
    options: SelectOption[];
    placeholder?: string;
  };

export function SelectField({
  label,
  optional,
  note,
  hint,
  error,
  options,
  placeholder,
  ...props
}: SelectFieldProps) {
  return (
    <Field label={label} optional={optional} note={note} hint={hint} error={error}>
      {({ className, ...control }) => (
        <div className="relative">
          <select
            {...props}
            {...control}
            className={`${className} cursor-pointer appearance-none pr-12`}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map(({ value, label: text }) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-text-secondary"
          />
        </div>
      )}
    </Field>
  );
}
