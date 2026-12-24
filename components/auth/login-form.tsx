"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { login } from "@/app/(auth)/actions";
import type { AuthFormState } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { AuthCard } from "./auth-card";
import { useFocusFirstError } from "./use-focus-first-error";

const INITIAL_STATE: AuthFormState = { values: {}, errors: {} };

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  useFocusFirstError(formRef, state);

  return (
    <AuthCard
      title="Entrar"
      subtitle="Bom te ver de novo."
      footer={{
        text: "Ainda não tem conta?",
        label: "Criar conta",
        href: "/register",
      }}
    >
      <form
        ref={formRef}
        action={formAction}
        noValidate
        className="flex flex-col gap-5"
      >
        <TextField
          name="email"
          type="email"
          label="E-mail"
          placeholder="seu@email.com"
          autoComplete="email"
          required
          defaultValue={state.values.email}
          error={state.errors.email}
        />
        <div className="flex flex-col gap-3">
          <PasswordField
            name="password"
            label="Senha"
            placeholder="Sua senha"
            autoComplete="current-password"
            required
            error={state.errors.password}
          />
          <Link
            href="/forgot-password"
            className="type-label self-end text-brand-link underline-offset-4 hover:underline"
          >
            Esqueci minha senha
          </Link>
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </AuthCard>
  );
}
