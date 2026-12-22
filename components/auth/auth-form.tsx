"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import type { AuthFormState } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";

type AuthField = {
  name: "name" | "email" | "password";
  label: string;
  type: "text" | "email" | "password";
  autoComplete: string;
  hint?: string;
};

type AuthFormProps = {
  title: string;
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  fields: AuthField[];
  submitLabel: string;
  pendingLabel: string;
  alternative: { text: string; label: string; href: "/login" | "/register" };
};

const INITIAL_STATE: AuthFormState = { values: {}, errors: {} };

export function AuthForm({
  title,
  action,
  fields,
  submitLabel,
  pendingLabel,
  alternative,
}: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);

  // Depois de um envio recusado, leva o foco ao primeiro campo com erro.
  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLInputElement>('[aria-invalid="true"]')
      ?.focus();
  }, [state]);

  return (
    <>
      <h1 className="type-large mb-6">{title}</h1>
      <form
        ref={formRef}
        action={formAction}
        noValidate
        className="flex flex-col gap-5"
      >
        {fields.map(({ name, type, ...field }) =>
          name === "password" ? (
            <PasswordField
              key={name}
              name={name}
              required
              error={state.errors[name]}
              {...field}
            />
          ) : (
            <TextField
              key={name}
              name={name}
              type={type}
              required
              defaultValue={state.values[name]}
              error={state.errors[name]}
              {...field}
            />
          ),
        )}
        <Button type="submit" disabled={isPending}>
          {isPending ? pendingLabel : submitLabel}
        </Button>
      </form>
      <p className="mt-6 text-center text-text-secondary">
        {alternative.text}{" "}
        <Link
          href={alternative.href}
          className="type-label text-brand-link underline-offset-4 hover:underline"
        >
          {alternative.label}
        </Link>
      </p>
    </>
  );
}
