import { Eye, Pencil } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GameCover } from "@/components/game/game-cover";
import { PageBackLink } from "@/components/layout/back-link";
import { DetailPageFallback } from "@/components/layout/detail-page-fallback";
import { MobilePageBar } from "@/components/layout/top-bar";
import { PostsSection } from "@/components/post/posts-section";
import { buttonClasses } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { formatCount, formatNumber } from "@/lib/format";
import { getMyGame } from "@/lib/mock-data";
import { editGameHref, gameHref, newPostAboutGameHref, ROUTES } from "@/lib/routes";

export async function generateMetadata({
  params,
}: PageProps<"/my-games/[id]">): Promise<Metadata> {
  const { id } = await params;
  const data = getMyGame(id);
  return { title: `${data?.game.name ?? "Meus jogos"} | Spawn Ideias` };
}

export default function MyGamePage({ params }: PageProps<"/my-games/[id]">) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback title="Meus jogos" backHref={ROUTES.myGames} backLabel="Meus jogos" />
      }
    >
      <MyGameContent params={params} />
    </Suspense>
  );
}

// Lê o id da URL dentro do Suspense acima, para a navegação ser instantânea.
async function MyGameContent({
  params,
}: {
  params: PageProps<"/my-games/[id]">["params"];
}) {
  const { id } = await params;
  const data = getMyGame(id);
  if (!data) notFound();
  const { game, posts } = data;

  const stats = [
    {
      value: game.awaitingReply ?? 0,
      label: "aguardando sua resposta",
      shortLabel: "aguardando",
      className: "bg-brand-soft text-brand-on-soft",
    },
    {
      value: game.updates,
      label: "sugestões de atualização",
      shortLabel: "sugestões",
      className: "bg-category-update-bg text-category-update",
    },
    {
      value: game.posts - game.updates,
      label: "reclamações",
      shortLabel: "reclamações",
      className: "bg-category-complaint-bg text-category-complaint",
    },
  ];

  return (
    <div data-own-mobile-top-bar className="mx-auto flex w-full max-w-6xl flex-col gap-2 lg:gap-5 lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title={game.name} titleAs="p" backHref={ROUTES.myGames} />
      </div>
      <PageBackLink fallbackHref={ROUTES.myGames}>Meus jogos</PageBackLink>

      {/* Celular: o topo e os números num bloco branco só. Desktop: cartões. */}
      <div className="flex flex-col gap-4 bg-surface-default p-4 lg:gap-5 lg:bg-transparent lg:p-0">
        <section
          aria-labelledby="game-name"
          className="flex flex-wrap items-center gap-4 lg:flex-nowrap lg:gap-5 lg:rounded-2xl lg:border lg:border-border-default lg:bg-surface-default lg:p-4"
        >
          <GameCover
            src={game.coverUrl}
            sizes="72px"
            className="aspect-3/4 w-18 shrink-0 rounded-[10px]"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Tag>{game.genre}</Tag>
            <h1 id="game-name" className="type-medium lg:type-large">
              {game.name}
            </h1>
            <p className="type-meta text-text-secondary">
              Página pública com {formatCount(game.posts, "publicação", "publicações")} e{" "}
              {formatCount(game.likes, "curtida", "curtidas")}
            </p>
          </div>
          <div className="flex gap-2.5 max-lg:w-full">
            <Link
              href={gameHref(game.id)}
              className={buttonClasses({ variant: "outline", className: "max-lg:flex-1" })}
            >
              <Eye aria-hidden />
              <span className="lg:hidden">Página pública</span>
              <span className="max-lg:hidden">Ver página pública</span>
            </Link>
            <Link
              href={editGameHref(game.id)}
              className={buttonClasses({ variant: "soft", className: "max-lg:flex-1" })}
            >
              <Pencil aria-hidden />
              Editar jogo
            </Link>
          </div>
        </section>

        <ul className="grid grid-cols-3 gap-2.5 lg:gap-3">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className={`flex flex-col gap-1 rounded-xl p-3 lg:p-4 ${stat.className}`}
            >
              <span className="type-stat">{formatNumber(stat.value)}</span>
              <span className="type-meta">
                <span className="lg:hidden">{stat.shortLabel}</span>
                <span className="max-lg:hidden">{stat.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <PostsSection
        posts={posts}
        newPostHref={newPostAboutGameHref(game.id)}
        showGame={false}
        defaultOrder="liked"
        searchPlaceholder="Buscar publicações deste jogo"
        awaitingTab
      />
    </div>
  );
}
