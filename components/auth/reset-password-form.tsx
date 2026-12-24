"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useActionState, useRef, useState } from "react";
import { resetPassword } from "@/app/(auth)/actions";
import type { ResetPasswordState } from "@/app/(auth)/actions";
import { Button, buttonClasses } from "@/components/ui/button";
import { PasswordField } from "@/components/ui/password-field";
import { PASSWORD_RULES } from "@/lib/password";
import { RecoveryCard } from "./recovery-card";
import { useFocusFirstError } from "./use-focus-first-error";

const INITIAL_STATE: ResetPasswordState = { errors: {} };

/** O link do e-mail traz o token que a API vai usar para conferir o pedido. */
function TokenInput() {
  const token = useSearchParams().get("token") ?? "";
  return <input type="hidden" name="token" value={token} />;
}

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    resetPassword,
    INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  useFocusFirstError(formRef, state);

  if (state.done) {
    return (
      <RecoveryCard
        title="Senha alterada"
        subtitle="Pronto! Agora é só entrar com a senha nova."
      >
        <Link href="/login" className={buttonClasses({ className: "w-full" })}>
          Entrar
        </Link>
      </RecoveryCard>
    );
  }

  const checks = [
    ...PASSWORD_RULES.map((rule) => ({
      label: rule.label,
      ok: rule.test(password),
    })),
    {
      label: "As duas senhas são iguais",
      ok: confirmation !== "" && confirmation === password,
    },
  ];

  return (
    <RecoveryCard
      title="Criar nova senha"
      subtitle="Use pelo menos 8 caracteres, com uma letra e um número."
    >
      <form
        ref={formRef}
        action={formAction}
        noValidate
        className="flex flex-col gap-5"
      >
        {/* Só o token depende da URL; o resto do card vem pronto do servidor. */}
        <Suspense>
          <TokenInput />
        </Suspense>
        <PasswordField
          name="password"
          label="Nova senha"
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={state.errors.password}
        />
        <div className="flex flex-col gap-3">
          <PasswordField
            name="confirmation"
            label="Confirmar nova senha"
            autoComplete="new-password"
            required
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            error={state.errors.confirmation}
          />
          <ul className="flex flex-col gap-1.5">
            {checks.map(({ label, ok }) => (
              <li
                key={label}
                className={`type-meta flex items-center gap-2 ${ok ? "text-text-primary" : "text-text-tertiary"}`}
              >
                <Check
                  aria-hidden
                  className={`size-3.5 shrink-0 ${ok ? "text-feedback-success" : "text-text-tertiary"}`}
                />
                {label}
                <span className="sr-only">
                  {ok ? "(cumprido)" : "(pendente)"}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Salvando..." : "Salvar nova senha"}
        </Button>
      </form>
    </RecoveryCard>
  );
}
