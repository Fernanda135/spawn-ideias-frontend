import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { login } from "../actions";

export const metadata: Metadata = { title: "Entrar | Spawn Ideias" };

export default function LoginPage() {
  return (
    <AuthShell>
      <AuthForm
        title="Entrar"
        action={login}
        fields={[
          { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
          {
            name: "password",
            label: "Senha",
            type: "password",
            autoComplete: "current-password",
          },
        ]}
        submitLabel="Entrar"
        pendingLabel="Entrando..."
        alternative={{
          text: "Ainda não tem conta?",
          label: "Criar conta",
          href: "/register",
        }}
      />
    </AuthShell>
  );
}
