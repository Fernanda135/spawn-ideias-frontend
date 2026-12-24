"use client";

import { Globe } from "lucide-react";
import { useActionState, useRef, useState } from "react";
import { register } from "@/app/(auth)/actions";
import type { AuthFormState } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { TextAreaField, TextField } from "@/components/ui/text-field";
import { UploadField } from "@/components/ui/upload-field";
import { PASSWORD_HINT } from "@/lib/password";
import type { UserRole } from "@/lib/types";
import { AuthCard } from "./auth-card";
import { RolePicker } from "./role-picker";
import { useFocusFirstError } from "./use-focus-first-error";

const INITIAL_STATE: AuthFormState = { values: {}, errors: {} };

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    register,
    INITIAL_STATE,
  );
  const [role, setRole] = useState<UserRole>("player");
  const formRef = useRef<HTMLFormElement>(null);
  const isDeveloper = role === "developer";
  const { values, errors } = state;

  useFocusFirstError(formRef, state);

  return (
    <AuthCard
      title="Criar conta"
      subtitle="Escolha como você vai usar o Spawn Ideias."
      footer={{ text: "Já tem conta?", label: "Entrar", href: "/login" }}
    >
      <form
        ref={formRef}
        action={formAction}
        noValidate
        className="flex flex-col gap-5"
      >
        <RolePicker name="role" value={role} onChange={setRole} />
        <TextField
          name="name"
          label={isDeveloper ? "Nome do estúdio ou desenvolvedor" : "Nome"}
          autoComplete={isDeveloper ? "organization" : "name"}
          required
          defaultValue={values.name}
          error={errors.name}
        />
        <TextField
          name="email"
          type="email"
          label="E-mail"
          autoComplete="email"
          required
          defaultValue={values.email}
          error={errors.email}
        />
        <PasswordField
          name="password"
          label="Senha"
          autoComplete="new-password"
          required
          hint={PASSWORD_HINT}
          error={errors.password}
        />
        <UploadField
          name="photo"
          label={isDeveloper ? "Foto ou logo" : "Foto de perfil"}
          optional
          error={errors.photo}
        />
        {isDeveloper && (
          <>
            <TextAreaField
              name="bio"
              label="Bio"
              optional
              rows={3}
              defaultValue={values.bio}
            />
            <Field label="Site" optional error={errors.site}>
              {({ className, ...control }) => (
                <div className="relative">
                  <Globe
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-text-secondary"
                  />
                  <input
                    {...control}
                    name="site"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    defaultValue={values.site}
                    className={`${className} pl-10.5`}
                  />
                </div>
              )}
            </Field>
          </>
        )}
        <Button type="submit" disabled={isPending}>
          {isPending ? "Criando conta..." : "Criar conta"}
        </Button>
      </form>
    </AuthCard>
  );
}
