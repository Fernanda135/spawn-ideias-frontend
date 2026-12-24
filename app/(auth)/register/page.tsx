import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Criar conta | Spawn Ideias" };

export default function RegisterPage() {
  return (
    <AuthShell compact wide>
      <RegisterForm />
    </AuthShell>
  );
}
