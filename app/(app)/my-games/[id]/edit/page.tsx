import type { Metadata } from "next";
import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Editar jogo | Spawn Ideias" };

// Ainda sem o formulário: só o título, para a navegação funcionar.
export default function EditGamePage() {
  return (
    <div data-own-mobile-top-bar className="mx-auto flex w-full max-w-6xl flex-col lg:gap-5 lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title="Editar jogo" backHref={ROUTES.myGames} />
      </div>
      <div className="max-lg:hidden">
        <PageBackLink fallbackHref={ROUTES.myGames}>Voltar</PageBackLink>
        <h1 className="type-large">Editar jogo</h1>
      </div>
    </div>
  );
}
