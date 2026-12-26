import { Link2, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GameCover } from "@/components/game/game-cover";
import { FollowButton } from "@/components/home/follow-button";
import { PageBackLink } from "@/components/layout/back-link";
import { DetailPageFallback } from "@/components/layout/detail-page-fallback";
import { MobilePageBar } from "@/components/layout/top-bar";
import { PostsSection } from "@/components/post/posts-section";
import { Avatar } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { formatCount, formatNumber } from "@/lib/format";
import { getGame } from "@/lib/mock-data";
import { newPostAboutGameHref, ROUTES } from "@/lib/routes";

const CARD = "lg:rounded-2xl lg:border lg:border-border-default lg:bg-surface-default";

export async function generateMetadata({
  params,
}: PageProps<"/games/[id]">): Promise<Metadata> {
  const { id } = await params;
  const data = getGame(id);
  return { title: `${data?.game.name ?? "Jogo"} | Spawn Ideias` };
}

export default function GamePage({ params }: PageProps<"/games/[id]">) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback
          title="Jogo"
          backHref={ROUTES.games}
          backLabel="Jogos"
        />
      }
    >
      <GameContent params={params} />
    </Suspense>
  );
}

// Lê o id da URL dentro do Suspense acima, para a navegação ser instantânea.
async function GameContent({
  params,
}: {
  params: PageProps<"/games/[id]">["params"];
}) {
  const { id } = await params;
  const data = getGame(id);
  if (!data) notFound();
  const { game, developer, posts } = data;
  const complaints = game.posts - game.updates;
  const newPostHref = newPostAboutGameHref(game.id);

  const stats = [
    {
      value: game.updates,
      label: "sugestões de atualização",
      shortLabel: "sugestões",
      className: "bg-category-update-bg text-category-update",
    },
    {
      value: complaints,
      label: "reclamações",
      shortLabel: "reclamações",
      className: "bg-category-complaint-bg text-category-complaint",
    },
    {
      value: game.likes,
      label: "curtidas nas publicações",
      shortLabel: "curtidas",
      // No celular cabem só as duas primeiras.
      className:
        "border border-border-default bg-surface-default text-text-primary max-lg:hidden",
    },
  ];

  return (
    <div data-own-mobile-top-bar className="mx-auto flex w-full max-w-6xl flex-col gap-2 lg:gap-5 lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title={game.name} titleAs="p" backHref={ROUTES.games} />
      </div>
      <PageBackLink fallbackHref={ROUTES.games}>Jogos</PageBackLink>

      {/* Celular: o topo e os números num bloco branco só. Desktop: cartões. */}
      <div className="flex flex-col gap-4 bg-surface-default p-4 lg:gap-5 lg:bg-transparent lg:p-0">
        <section
          aria-labelledby="game-name"
          className={`grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 lg:gap-x-6 lg:p-6 ${CARD}`}
        >
          <GameCover
            src={game.coverUrl}
            sizes="(min-width: 1024px) 124px, 96px"
            className="aspect-3/4 w-24 rounded-xl lg:row-span-2 lg:w-31"
          />
          <div className="flex min-w-0 flex-col gap-1.5 lg:gap-2">
            <Tag>{game.genre}</Tag>
            <h1 id="game-name" className="type-medium lg:type-large">
              {game.name}
            </h1>
            {/* Celular: só quem fez. Desktop: com seguidores e o botão. */}
            <p className="type-meta flex items-center gap-1.5 lg:hidden">
              {developer ? (
                <>
                  <Avatar person={developer} size="xs" shape="square" />
                  {developer.name}
                </>
              ) : (
                <span className="text-text-secondary">Jogo externo</span>
              )}
            </p>
            {game.description && (
              <p className="text-text-secondary max-lg:hidden">{game.description}</p>
            )}
            <DeveloperRow developer={developer} className="max-lg:hidden" />
          </div>

          {game.description && (
            <p className="col-span-2 text-text-secondary lg:hidden">{game.description}</p>
          )}
          <div className="col-span-2 flex gap-2.5 lg:col-span-1 lg:col-start-2">
            <Link
              href={newPostHref}
              className={buttonClasses({ variant: "accent", className: "max-lg:flex-1" })}
            >
              <Plus aria-hidden />
              <span className="lg:hidden">Publicar sobre o jogo</span>
              <span className="max-lg:hidden">Publicar sobre este jogo</span>
            </Link>
            {game.site && (
              <a
                href={`https://${game.site}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Site do jogo: ${game.site} (abre em nova aba)`}
                className={buttonClasses({ variant: "outline", className: "max-lg:w-10.5 max-lg:px-0" })}
              >
                <Link2 aria-hidden />
                <span aria-hidden className="max-lg:hidden">
                  {game.site}
                </span>
              </a>
            )}
          </div>
        </section>

        <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3">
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
        newPostHref={newPostHref}
        showGame={false}
        searchPlaceholder="Buscar publicações deste jogo"
      />
    </div>
  );
}

type Developer = NonNullable<NonNullable<ReturnType<typeof getGame>>["developer"]>;

function DeveloperRow({
  developer,
  className,
}: {
  developer?: Developer;
  className: string;
}) {
  if (!developer) {
    return (
      <p className={`type-meta text-text-secondary ${className}`}>
        Jogo externo, adicionado pela comunidade
      </p>
    );
  }
  return (
    <div className={`flex items-center gap-3 py-1 ${className}`}>
      <Avatar person={developer} size="sm" shape="square" />
      <div className="flex flex-col">
        <Link
          href={developer.href}
          className="type-label rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
        >
          {developer.name}
        </Link>
        <span className="type-caption text-text-tertiary">
          {formatCount(developer.followers, "seguidor", "seguidores")}
        </span>
      </div>
      <FollowButton name={developer.name} initialFollowing={developer.following} />
    </div>
  );
}
