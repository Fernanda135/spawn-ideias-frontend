import type { Metadata } from "next";
import { Suspense } from "react";
import { createPost } from "@/app/(app)/posts/actions";
import { CategoryHelp } from "@/components/post/category-help";
import { PostForm } from "@/components/post/post-form";
import { PageLoader } from "@/components/ui/page-loader";
import { PLATFORM_GAMES } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Nova publicação | Spawn Ideias" };

export default function NewPostPage({ searchParams }: PageProps<"/new-post">) {
  return (
    <div className="mx-auto flex w-full max-w-6xl items-start gap-8 lg:p-6">
      <div className="min-w-0 flex-1 bg-surface-default p-4 sm:p-6 lg:rounded-2xl lg:border lg:border-border-default lg:p-8">
        <Suspense fallback={<PageLoader />}>
          <NewPostForm searchParams={searchParams} />
        </Suspense>
      </div>
      <CategoryHelp />
    </div>
  );
}

// Lê a URL dentro do Suspense acima, para a navegação ser instantânea.
async function NewPostForm({
  searchParams,
}: {
  searchParams: PageProps<"/new-post">["searchParams"];
}) {
  // "Publicar sobre este jogo", na página do jogo, abre com o jogo escolhido.
  const { game: gameId } = await searchParams;
  const game = PLATFORM_GAMES.find((item) => item.id === gameId);

  return (
    <PostForm
      heading="Nova publicação"
      submitLabel="Publicar"
      pendingLabel="Publicando..."
      cancelHref={ROUTES.home}
      action={createPost}
      games={PLATFORM_GAMES}
      initialValues={
        game ? { category: "update", game, title: "", body: "" } : undefined
      }
    />
  );
}
