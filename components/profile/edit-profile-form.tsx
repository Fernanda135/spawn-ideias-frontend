"use client";

import Link from "next/link";
import { startTransition, useActionState, useRef, useState } from "react";
import { toast } from "sonner";
import type { FormEvent } from "react";
import { updateProfile } from "@/app/(app)/profile/actions";
import type { ProfileFormState } from "@/app/(app)/profile/actions";
import { useFocusFirstError } from "@/components/auth/use-focus-first-error";
import { Button, buttonClasses } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { ROUTES } from "@/lib/routes";
import type { Person } from "@/lib/types";
import { ChangePasswordModal } from "./change-password-modal";
import { ProfilePhotoField } from "./profile-photo-field";

const INITIAL_STATE: ProfileFormState = { errors: {} };

type EditProfileFormProps = {
  user: Person & { email: string; photoUrl?: string; passwordChanged: string };
};

export function EditProfileForm({ user }: EditProfileFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateProfile,
    INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordChanged, setPasswordChanged] = useState(user.passwordChanged);
  const { errors } = state;

  useFocusFirstError(formRef, state);

  // Envio manual, sem o reset automático do <form action>: num erro, nome,
  // e-mail e a foto escolhida continuam como estavam.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5"
      >
        <ProfilePhotoField
          person={user}
          photoUrl={user.photoUrl}
          error={errors.photo}
        />
        <TextField
          name="name"
          label="Nome"
          autoComplete="name"
          defaultValue={user.name}
          error={errors.name}
        />
        <TextField
          name="email"
          type="email"
          label="E-mail"
          autoComplete="email"
          defaultValue={user.email}
          error={errors.email}
        />
        <div className="flex flex-col gap-2">
          <span className="type-label">Senha</span>
          <div className="flex min-h-12 items-center justify-between gap-3 rounded-[10px] border border-border-strong px-3.5">
            <span role="status" className="type-meta text-text-secondary">
              Alterada {passwordChanged}
            </span>
            <button
              type="button"
              onClick={() => setChangingPassword(true)}
              className="type-meta cursor-pointer rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              Alterar senha
            </button>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Link
            href={ROUTES.profile}
            className={buttonClasses({ variant: "ghost" })}
          >
            Cancelar
          </Link>
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              "Salvando..."
            ) : (
              <>
                <span className="lg:hidden">Salvar</span>
                <span className="max-lg:hidden">Salvar alterações</span>
              </>
            )}
          </Button>
        </div>
      </form>

      {changingPassword && (
        <ChangePasswordModal
          onClose={() => setChangingPassword(false)}
          onChanged={() => {
            setPasswordChanged("agora");
            setChangingPassword(false);
            toast.success("Senha alterada");
          }}
        />
      )}
    </>
  );
}
