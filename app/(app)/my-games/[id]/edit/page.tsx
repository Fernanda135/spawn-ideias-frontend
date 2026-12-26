import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { updateGame } from "@/app/(app)/my-games/actions";
import { GameForm } from "@/components/game/game-form";
import { DetailPageFallback } from "@/components/layout/detail-page-fallback";
import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { getMyGame } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Editar jogo | Spawn Ideias" };

export default function EditGamePage({ params }: PageProps<"/my-games/[id]/edit">) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback title="Editar jogo" backHref={ROUTES.myGames} backLabel="Meus jogos" />
      }
    >
      <EditGameContent params={params} />
    </Suspense>
  );
}

// Lê o id da URL dentro do Suspense acima, para a navegação ser instantânea.
async function EditGameContent({
  params,
}: {
  params: PageProps<"/my-games/[id]/edit">["params"];
}) {
  const { id } = await params;
  // Só os jogos do estúdio logado.
  const data = getMyGame(id);
  if (!data) notFound();
  const { game } = data;

  return (
    <div data-own-mobile-top-bar className="mx-auto w-full max-w-6xl lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title="Editar jogo" titleAs="p" backHref={ROUTES.myGames} backIcon="close" />
      </div>
      <PageBackLink fallbackHref={ROUTES.myGames}>Meus jogos</PageBackLink>
      <GameForm
        heading="Editar jogo"
        submitLabel="Salvar alterações"
        shortSubmitLabel="Salvar"
        pendingLabel="Salvando..."
        action={updateGame}
        developer={game.developer ?? ""}
        gameId={game.id}
        posts={game.posts}
        initialValues={{
          name: game.name,
          genre: game.genre,
          description: game.description ?? "",
          link: game.site ?? "",
          coverUrl: game.coverUrl,
          // Os exemplos não têm o nome do arquivo enviado.
          coverFileName: `capa-${game.id}.jpg`,
        }}
      />
    </div>
  );
}
