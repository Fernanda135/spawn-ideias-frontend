import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { PostsSection } from "@/components/post/posts-section";
import { formatCount, formatList } from "@/lib/format";
import { getMyStudio } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Publicações sobre seus jogos | Spawn Ideias",
};

export default function GamePostsPage() {
  // Só desenvolvedores têm jogos.
  const studio = getMyStudio();
  if (!studio) notFound();
  const { games, posts } = studio;
  const total = games.reduce((sum, game) => sum + game.posts, 0);

  return (
    <div
      data-own-mobile-top-bar
      className="mx-auto flex w-full max-w-6xl flex-col lg:gap-5 lg:p-6"
    >
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Publicações sobre seus jogos"
          titleAs="p"
          backHref={ROUTES.profile}
        />
      </div>
      <div>
        <PageBackLink fallbackHref={ROUTES.profile}>Meu perfil</PageBackLink>
        <div className="flex flex-col gap-1 max-lg:sr-only">
          <h1 className="type-large">Publicações sobre seus jogos</h1>
          <p className="type-meta text-text-secondary">
            {formatCount(total, "publicação", "publicações")} sobre{" "}
            {formatList(games.map((game) => game.name))}
          </p>
        </div>
      </div>
      <PostsSection
        posts={posts}
        newPostHref={ROUTES.newPost}
        games={games}
      />
    </div>
  );
}
