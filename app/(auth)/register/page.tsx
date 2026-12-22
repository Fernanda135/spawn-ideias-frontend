import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { register } from "../actions";

export const metadata: Metadata = { title: "Criar conta | Spawn Ideias" };

export default function RegisterPage() {
  return (
    <AuthShell compact>
      <AuthForm
        title="Criar conta"
        action={register}
        fields={[
          { name: "name", label: "Nome", type: "text", autoComplete: "name" },
          { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
          {
            name: "password",
            label: "Senha",
            type: "password",
            autoComplete: "new-password",
            hint: "Pelo menos 8 caracteres.",
          },
        ]}
        submitLabel="Criar conta"
        pendingLabel="Criando conta..."
        alternative={{ text: "Já tem conta?", label: "Entrar", href: "/login" }}
      />
    </AuthShell>
  );
}
