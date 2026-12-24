import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";

type RecoveryCardProps = {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
};

/** Tela das etapas de recuperação de senha: fundo roxo, logo e um card no centro. */
export function RecoveryCard({ title, subtitle, children }: RecoveryCardProps) {
  return (
    <div className="bg-auth relative flex flex-1 flex-col px-4 py-10 sm:px-6">
      <div aria-hidden className="bg-auth-grid fixed inset-0" />
      <main className="relative m-auto flex w-full max-w-100 flex-col items-center">
        <Logo className="w-26 text-text-on-brand" />
        <div className="mt-6 w-full rounded-2xl bg-surface-default p-6 shadow-2xl sm:p-7">
          <h1 className="type-large text-center">{title}</h1>
          <p className="mt-2 mb-6 text-center text-text-secondary">
            {subtitle}
          </p>
          {children}
        </div>
      </main>
    </div>
  );
}

/** Linha de texto com link no rodapé do card, como "Lembrou a senha? Voltar para o login". */
export function RecoveryFooter({ children }: { children: ReactNode }) {
  return <p className="mt-6 text-center text-text-secondary">{children}</p>;
}

export const FOOTER_LINK_CLASSES =
  "type-label cursor-pointer text-brand-link underline-offset-4 hover:underline";
