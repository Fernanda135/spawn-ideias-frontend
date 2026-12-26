import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { updatePost } from "@/app/(app)/posts/actions";
import { CategoryHelp } from "@/components/post/category-help";
import { PostForm } from "@/components/post/post-form";
import { PageLoader } from "@/components/ui/page-loader";
import { CURRENT_USER, getPost, PLATFORM_GAMES } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Editar publicação | Spawn Ideias" };

export default function EditPostPage({ params }: PageProps<"/my-posts/[id]/edit">) {
  return (
    <Suspense fallback={<PageLoader />}>
      <EditPostContent params={params} />
    </Suspense>
  );
}

// Lê o id da URL dentro do Suspense acima, para a navegação ser instantânea.
async function EditPostContent({
  params,
}: {
  params: PageProps<"/my-posts/[id]/edit">["params"];
}) {
  const { id } = await params;
  const data = getPost(id);
  // Só quem publicou pode editar.
  if (!data || data.post.author.name !== CURRENT_USER.name) notFound();
  const { post, paragraphs } = data;

  return (
    <div className="mx-auto flex w-full max-w-6xl items-start gap-8 lg:p-6">
      <div className="min-w-0 flex-1 bg-surface-default p-4 sm:p-6 lg:rounded-2xl lg:border lg:border-border-default lg:p-8">
        <PostForm
          heading="Editar publicação"
          submitLabel="Salvar alterações"
          pendingLabel="Salvando..."
          cancelHref={ROUTES.myPosts}
          action={updatePost}
          games={PLATFORM_GAMES}
          postId={post.id}
          initialValues={{
            category: post.category,
            game: post.game,
            genre: post.suggestedGenre,
            title: post.title,
            body: paragraphs.join("\n\n"),
          }}
        />
      </div>
      <CategoryHelp />
    </div>
  );
}
