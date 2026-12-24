"use client";

import { useActionState, useRef } from "react";
import { requestPasswordReset } from "@/app/(auth)/actions";
import type { ForgotPasswordState } from "@/app/(auth)/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { AuthCard } from "./auth-card";
import { useFocusFirstError } from "./use-focus-first-error";

const INITIAL_STATE: ForgotPasswordState = {};

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    requestPasswordReset,
    INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  useFocusFirstError(formRef, state);

  return (
    <AuthCard
      title="Esqueci minha senha"
      subtitle="Informe seu e-mail e enviaremos um link para criar uma nova senha."
      footer={{ text: "Lembrou a senha?", label: "Entrar", href: "/login" }}
    >
      <form
        ref={formRef}
        action={formAction}
        noValidate
        className="flex flex-col gap-5"
      >
        {state.sentTo && (
          <Alert tone="success">
            Se existir uma conta com {state.sentTo}, o link chega em alguns
            minutos. Confira também a caixa de spam.
          </Alert>
        )}
        <TextField
          name="email"
          type="email"
          label="E-mail"
          placeholder="seu@email.com"
          autoComplete="email"
          required
          defaultValue={state.email}
          error={state.error}
        />
        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Enviando..."
            : state.sentTo
              ? "Enviar de novo"
              : "Enviar link"}
        </Button>
      </form>
    </AuthCard>
  );
}
