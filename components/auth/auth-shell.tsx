import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";

type AuthShellProps = {
  /** No celular, mostra só a logo, deixando espaço para formulários longos. */
  compact?: boolean;
  /** Formulário mais largo, para o cadastro. */
  wide?: boolean;
  children: ReactNode;
};

export function AuthShell({
  compact = false,
  wide = false,
  children,
}: AuthShellProps) {
  return (
    <div className="flex h-dvh flex-col bg-surface-default sm:bg-background-canvas lg:flex-row">
      <div className="bg-auth relative shrink-0 overflow-hidden px-6 py-8 text-text-on-brand max-lg:rounded-b-3xl lg:flex lg:w-[51.4%] lg:flex-col lg:justify-center lg:px-16 lg:py-[clamp(2rem,8vh,4.5rem)]">
        <div aria-hidden className="bg-auth-grid absolute inset-0" />
        <div className="relative lg:flex lg:min-h-0 lg:flex-col">
          <Logo className="w-29.5 shrink-0 lg:w-43.5" />
          <p
            className={`type-display-small lg:type-display mt-7 max-w-md text-balance lg:mt-[clamp(1.5rem,7vh,4.5rem)] ${compact ? "max-lg:hidden" : ""}`}
          >
            Suas ideias chegam a quem faz o jogo.
          </p>
          <p className="type-lead mt-4 max-w-md text-navigation-text max-lg:hidden">
            Sugira atualizações, aponte problemas e compartilhe ideias de jogos.
            Os desenvolvedores leem e respondem.
          </p>
          <Image
            src="/auth-preview.png"
            alt=""
            width={593}
            height={445}
            loading="eager"
            className="mt-[clamp(1.5rem,6vh,4rem)] min-h-0 object-contain object-left drop-shadow-2xl max-lg:hidden"
          />
        </div>
      </div>
      {/* só o formulário rola; o painel fica parado. */}
      <main className="flex min-h-0 flex-1 items-start justify-center overflow-y-auto px-6 py-8 lg:items-center-safe">
        <div className={`w-full ${wide ? "max-w-120" : "max-w-100"}`}>
          {children}
        </div>
      </main>
    </div>
  );
}
