import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GameCover } from "@/components/game/game-cover";
import { PageBackLink } from "@/components/layout/back-link";
import { DetailPageFallback } from "@/components/layout/detail-page-fallback";
import { MobilePageBar } from "@/components/layout/top-bar";
import { CommentsSection } from "@/components/post/comments-section";
import { GameReference, SuggestedGenre } from "@/components/post/post-parts";
import { Avatar } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import { LikeButton } from "@/components/ui/like-button";
import { CategoryTag } from "@/components/ui/tag";
import { formatCount } from "@/lib/format";
import { CURRENT_USER, DEVELOPERS, getPost } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

const CARD = "bg-surface-default lg:rounded-2xl lg:border lg:border-border-default";

export async function generateMetadata({
  params,
}: PageProps<"/posts/[id]">): Promise<Metadata> {
  const { id } = await params;
  const data = getPost(id);
  return { title: `${data?.post.title ?? "Publicação"} | Spawn Ideias` };
}

export default function PostPage({ params }: PageProps<"/posts/[id]">) {
  return (
    <Suspense
      fallback={
        <DetailPageFallback
          title="Publicação"
          backHref={ROUTES.home}
          backLabel="Voltar"
          ownBottomBar
        />
      }
    >
      <PostContent params={params} />
    </Suspense>
  );
}

// Lê o id da URL dentro do Suspense acima, para a navegação ser instantânea.
async function PostContent({
  params,
}: {
  params: PageProps<"/posts/[id]">["params"];
}) {
  const { id } = await params;
  const data = getPost(id);
  if (!data) notFound();
  const { post, paragraphs, comments, totalComments, authorStats } = data;
  const { game } = post;
  const developer = game?.developer ? DEVELOPERS[game.developer] : undefined;

  return (
    // No celular, esta página usa a própria barra do topo e o campo de
    // comentário no lugar da navegação inferior.
    <div
      data-own-mobile-top-bar
      data-own-mobile-bottom-bar
      className="mx-auto w-full max-w-6xl lg:p-6"
    >
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title="Publicação" titleAs="p" backHref={ROUTES.home} />
      </div>
      <PageBackLink fallbackHref={ROUTES.home}>Voltar</PageBackLink>

      <div className="flex items-start gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-2 lg:gap-5">
          <article className={`${CARD} flex flex-col gap-3 p-4 lg:p-6`}>
            <header className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 max-lg:w-full">
                <Avatar person={post.author} size="xs" />
                <span className="type-meta">{post.author.name}</span>
                <span className="type-caption text-text-tertiary">
                  {post.timeLabel}
                </span>
              </div>
              <CategoryTag category={post.category} />
            </header>
            <h1 className="type-title font-sans text-xl leading-7">
              {post.title}
            </h1>
            {post.imageUrl && (
              <div className="relative aspect-2/1 overflow-hidden rounded-[10px]">
                <Image
                  src={post.imageUrl}
                  alt={`Imagem da publicação: ${post.title}`}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col gap-3 text-text-secondary">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {/* No desktop o jogo aparece na coluna ao lado. */}
            {game && (
              <div className="xl:hidden">
                <GameReference game={game} />
              </div>
            )}
            {post.suggestedGenre && <SuggestedGenre genre={post.suggestedGenre} />}
            <div>
              <LikeButton
                initialCount={post.likes}
                initialLiked={post.liked}
                variant="pill"
              />
            </div>
          </article>

          <CommentsSection
            className={CARD}
            total={totalComments}
            initialComments={comments}
            currentUser={CURRENT_USER}
            gameDeveloper={game?.developer}
          />
        </div>

        <aside className="flex w-72 shrink-0 flex-col gap-5 max-xl:hidden">
          {game && (
            <section className={`${CARD} flex flex-col gap-3 p-5`}>
              <h2 className="type-caption font-sans text-text-tertiary">
                Jogo vinculado
              </h2>
              <div className="flex gap-3">
                <GameCover
                  src={game.coverUrl}
                  sizes="72px"
                  className="h-24 w-18 rounded-[10px]"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="type-medium">{game.name}</p>
                  <p className="type-meta text-text-secondary">{game.genre}</p>
                  {developer ? (
                    <p className="type-meta mt-1 flex items-center gap-1.5">
                      <Avatar person={developer} size="xs" shape="square" />
                      {developer.name}
                    </p>
                  ) : (
                    <p className="type-caption text-text-tertiary">
                      Jogo externo
                    </p>
                  )}
                </div>
              </div>
              {game.description && (
                <p className="type-meta text-text-secondary">
                  {game.description}
                </p>
              )}
              <Link
                href={`${ROUTES.games}/${game.id}`}
                className={buttonClasses({ variant: "outline", className: "w-full" })}
              >
                Ver página do jogo
              </Link>
            </section>
          )}
          <section className={`${CARD} flex flex-col gap-3 p-5`}>
            <h2 className="type-caption font-sans text-text-tertiary">
              Publicado por
            </h2>
            <p className="type-label flex items-center gap-2">
              <Avatar person={post.author} />
              {post.author.name}
            </p>
            {authorStats && (
              <p className="type-caption text-text-secondary">
                {formatCount(authorStats.posts, "publicação", "publicações")},{" "}
                {formatCount(authorStats.likes, "curtida recebida", "curtidas recebidas")}
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
