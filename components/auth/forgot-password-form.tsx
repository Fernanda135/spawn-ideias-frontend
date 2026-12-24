"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { requestPasswordReset } from "@/app/(auth)/actions";
import type { ForgotPasswordState } from "@/app/(auth)/actions";
import { Button, buttonClasses } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import {
  FOOTER_LINK_CLASSES,
  RecoveryCard,
  RecoveryFooter,
} from "./recovery-card";
import { useFocusFirstError } from "./use-focus-first-error";

const INITIAL_STATE: ForgotPasswordState = {};

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    requestPasswordReset,
    INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  useFocusFirstError(formRef, state);

  if (state.sentTo) {
    return (
      <RecoveryCard
        title="Confira seu e-mail"
        subtitle={`Enviamos um link para ${state.sentTo}. Ele vale por 30 minutos.`}
      >
        <Link
          href="/login"
          className={buttonClasses({ variant: "outline", className: "w-full" })}
        >
          Voltar para o login
        </Link>
        <form action={formAction}>
          <input type="hidden" name="email" value={state.sentTo} />
          <input type="hidden" name="resend" value="1" />
          <RecoveryFooter>
            Não chegou?{" "}
            <button
              type="submit"
              disabled={isPending}
              className={`${FOOTER_LINK_CLASSES} disabled:cursor-wait disabled:opacity-60`}
            >
              {isPending ? "Reenviando..." : "Reenviar link"}
            </button>
          </RecoveryFooter>
          <p
            role="status"
            className="type-meta mt-2 text-center text-feedback-success"
          >
            {state.resends
              ? "Link reenviado. Confira também a caixa de spam."
              : ""}
          </p>
        </form>
      </RecoveryCard>
    );
  }

  return (
    <RecoveryCard
      title="Recuperar senha"
      subtitle="Informe o e-mail da sua conta. Vamos enviar um link para criar uma senha nova."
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
          defaultValue={state.email}
          error={state.error}
        />
        <Button type="submit" disabled={isPending}>
          {isPending ? "Enviando..." : "Enviar link"}
        </Button>
      </form>
      <RecoveryFooter>
        Lembrou a senha?{" "}
        <Link href="/login" className={FOOTER_LINK_CLASSES}>
          Voltar para o login
        </Link>
      </RecoveryFooter>
    </RecoveryCard>
  );
}
