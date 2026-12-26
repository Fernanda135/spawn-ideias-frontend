import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createGame } from "@/app/(app)/my-games/actions";
import { GameForm } from "@/components/game/game-form";
import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { getMyStudio } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Cadastrar jogo | Spawn Ideias" };

export default function NewGamePage() {
  // Só desenvolvedores cadastram jogos.
  const studio = getMyStudio();
  if (!studio) notFound();

  return (
    <div data-own-mobile-top-bar className="mx-auto w-full max-w-6xl lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Cadastrar jogo"
          titleAs="p"
          backHref={ROUTES.myGames}
          backIcon="close"
        />
      </div>
      <PageBackLink fallbackHref={ROUTES.myGames}>Meus jogos</PageBackLink>
      <GameForm
        heading="Cadastrar jogo"
        submitLabel="Cadastrar jogo"
        shortSubmitLabel="Cadastrar"
        pendingLabel="Cadastrando..."
        action={createGame}
        developer={studio.developer.name}
      />
    </div>
  );
}
