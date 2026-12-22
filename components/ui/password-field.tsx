"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { ComponentProps } from "react";
import { Field } from "./field";
import type { FieldProps } from "./field";

type PasswordFieldProps = FieldProps &
  Omit<ComponentProps<"input">, "id" | "className" | "type">;

export function PasswordField({
  label,
  optional,
  hint,
  error,
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <Field label={label} optional={optional} hint={hint} error={error}>
      {({ className, ...control }) => (
        <div className="relative">
          <input
            {...props}
            {...control}
            type={visible ? "text" : "password"}
            className={`${className} pr-12`}
          />
          <button
            type="button"
            aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center rounded-[10px] text-text-secondary focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand-primary"
          >
            <Icon aria-hidden className="size-4.5" />
          </button>
        </div>
      )}
    </Field>
  );
}
