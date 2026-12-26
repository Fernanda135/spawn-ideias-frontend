import { Globe } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GameCard } from "@/components/game/game-card";
import { GameRow } from "@/components/game/game-row";
import { FollowButton } from "@/components/home/follow-button";
import { PageBackLink } from "@/components/layout/back-link";
import { DetailPageFallback } from "@/components/layout/detail-page-fallback";
import { MobilePageBar } from "@/components/layout/top-bar";
import { PostsSection } from "@/components/post/posts-section";
import { Avatar } from "@/components/ui/avatar";
import { Tag } from "@/components/ui/tag";
import { formatCount } from "@/lib/format";
import { getDeveloperPage } from "@/lib/mock-data";
import { gameHref, ROUTES } from "@/lib/routes";

export async function generateMetadata({
  params,
}: PageProps<"/developers/[id]">): Promise<Metadata> {
  const { id } = await params;
  const data = getDeveloperPage(id);
  return { title: `${data?.developer.name ?? "Desenvolvedor"} | Spawn Ideias` };
}

export default function DeveloperPage({ params }: PageProps<"/developers/[id]">) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback
          title="Desenvolvedor"
          backHref={ROUTES.developers}
          backLabel="Desenvolvedores"
        />
      }
    >
      <DeveloperContent params={params} />
    </Suspense>
  );
}

// Lê o id da URL dentro do Suspense acima, para a navegação ser instantânea.
async function DeveloperContent({
  params,
}: {
  params: PageProps<"/developers/[id]">["params"];
}) {
  const { id } = await params;
  const data = getDeveloperPage(id);
  if (!data) notFound();
  const { developer, games, posts } = data;

  const site = developer.site && (
    <a
      href={`https://${developer.site}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
    >
      <Globe aria-hidden className="size-3.5 max-lg:hidden" />
      {developer.site}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );

  return (
    <div data-own-mobile-top-bar className="mx-auto flex w-full max-w-6xl flex-col gap-2 lg:gap-6 lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title={developer.name} titleAs="p" backHref={ROUTES.developers} />
      </div>
      <PageBackLink fallbackHref={ROUTES.developers}>Desenvolvedores</PageBackLink>

      {/* Celular: avatar e nome lado a lado, o resto embaixo. Desktop: avatar,
          texto no meio e o botão à direita. */}
      <section
        aria-labelledby="developer-name"
        className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 bg-surface-default p-4 lg:grid-cols-[auto_1fr_auto] lg:gap-x-6 lg:gap-y-2 lg:rounded-2xl lg:border lg:border-border-default lg:p-6"
      >
        <span className="lg:row-span-3">
          <span className="lg:hidden">
            <Avatar person={developer} size="md" shape="square" />
          </span>
          <span className="max-lg:hidden">
            <Avatar person={developer} size="lg" shape="square" />
          </span>
        </span>
        <div className="flex flex-col items-start gap-1 lg:flex-row lg:items-center lg:gap-2.5 lg:self-end">
          <h1 id="developer-name" className="type-medium lg:type-large">
            {developer.name}
          </h1>
          <Tag tone="developer">Desenvolvedor</Tag>
        </div>
        <p className="col-span-2 text-text-secondary lg:col-span-1 lg:col-start-2">
          {developer.bio}
        </p>
        <p className="type-meta col-span-2 flex flex-wrap items-center gap-x-5 gap-y-1 lg:col-span-1 lg:col-start-2 lg:self-start">
          <span className="max-lg:hidden">{site}</span>
          <span>{formatCount(developer.followers, "seguidor", "seguidores")}</span>
          <span className="max-lg:hidden">
            {formatCount(games.length, "jogo cadastrado", "jogos cadastrados")}
          </span>
          <span className="lg:hidden">{site}</span>
        </p>
        <FollowButton
          name={developer.name}
          initialFollowing={developer.following}
          className="max-lg:col-span-2 max-lg:min-h-10.5 max-lg:w-full lg:col-start-3 lg:row-span-3 lg:row-start-1"
        />
      </section>

      <section
        aria-labelledby="games-heading"
        className="flex flex-col gap-3 bg-surface-default p-4 lg:gap-4 lg:bg-transparent lg:p-0"
      >
        <h2 id="games-heading" className="type-medium">
          Jogos
        </h2>
        {/* Celular: capas em pé, 2 por linha. Desktop: cartões deitados. */}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:gap-4">
          {games.map((game) => (
            <li key={game.id} className="flex">
              <div className="flex w-full lg:hidden">
                <GameCard
                  game={game}
                  posts={game.posts}
                  href={gameHref(game.id)}
                  sizes="50vw"
                />
              </div>
              <div className="w-full max-lg:hidden">
                <GameRow game={game} posts={game.posts} href={gameHref(game.id)} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <PostsSection
        posts={posts}
        newPostHref={ROUTES.newPost}
        heading="Publicações sobre os jogos"
        defaultOrder="liked"
      />
    </div>
  );
}
