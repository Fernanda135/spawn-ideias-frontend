"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useFocusFirstError } from "@/components/auth/use-focus-first-error";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { PasswordField } from "@/components/ui/password-field";
import { isValidPassword, PASSWORD_HINT } from "@/lib/password";

type ChangePasswordModalProps = {
  onClose: () => void;
  onChanged: () => void;
};

// Sem API ainda: confere só o formato. Com a API, envie as duas senhas e
// mostre o erro dela se a senha atual não bater.
export function ChangePasswordModal({ onClose, onChanged }: ChangePasswordModalProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<{ current?: string; next?: string }>({});

  useFocusFirstError(formRef, errors);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const current = String(data.get("currentPassword") ?? "");
    const next = String(data.get("newPassword") ?? "");
    const nextErrors = {
      current: current ? undefined : "Informe sua senha atual.",
      next: !isValidPassword(next)
        ? "Use pelo menos 8 caracteres, com uma letra e um número."
        : next === current
          ? "A senha nova precisa ser diferente da atual."
          : undefined,
    };
    if (nextErrors.current || nextErrors.next) {
      setErrors(nextErrors);
      return;
    }
    onChanged();
  }

  return (
    <Modal open onClose={onClose} title="Alterar senha">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4 text-text-primary"
      >
        <PasswordField
          name="currentPassword"
          label="Senha atual"
          autoComplete="current-password"
          error={errors.current}
        />
        <PasswordField
          name="newPassword"
          label="Nova senha"
          autoComplete="new-password"
          hint={PASSWORD_HINT}
          error={errors.next}
        />
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">Salvar senha</Button>
        </div>
      </form>
    </Modal>
  );
}
