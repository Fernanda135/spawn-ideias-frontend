import type { ComponentProps } from "react";
import { Field } from "./field";
import type { FieldProps } from "./field";

type NativeProps<T extends "input" | "textarea"> = Omit<
  ComponentProps<T>,
  "id" | "className"
>;

export function TextField({
  label,
  optional,
  note,
  hint,
  error,
  ...props
}: FieldProps & NativeProps<"input">) {
  return (
    <Field label={label} optional={optional} note={note} hint={hint} error={error}>
      {(control) => <input {...props} {...control} />}
    </Field>
  );
}

export function TextAreaField({
  label,
  optional,
  note,
  hint,
  error,
  rows = 4,
  ...props
}: FieldProps & NativeProps<"textarea">) {
  return (
    <Field label={label} optional={optional} note={note} hint={hint} error={error}>
      {({ className, ...control }) => (
        <textarea
          {...props}
          {...control}
          rows={rows}
          className={`${className} min-h-30 resize-y py-3.5`}
        />
      )}
    </Field>
  );
}
