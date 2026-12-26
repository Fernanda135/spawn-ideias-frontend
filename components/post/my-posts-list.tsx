"use client";

import { FilePen, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonClasses, Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { Modal } from "@/components/ui/dialog";
import { FilterSelect } from "@/components/ui/filter-select";
import { Tabs } from "@/components/ui/tabs";
import { formatCount, formatNumber } from "@/lib/format";
import type { FeedPost } from "@/lib/mock-data";
import { editPostHref, postHref, ROUTES } from "@/lib/routes";
import type { Category } from "@/lib/types";
import { PostCard } from "./post-card";

type Filter = "all" | Category;
type Sort = "recent" | "likes" | "comments";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Todas" },
  { value: "update", label: "Sugestões" },
  { value: "complaint", label: "Reclamações" },
  { value: "idea", label: "Ideias" },
];

const SORTS: { value: Sort; label: string }[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "likes", label: "Mais curtidas" },
  { value: "comments", label: "Mais comentadas" },
];

/** "com os 148 comentários e as 1.204 curtidas", ou nada se não houver. */
function describeLosses({ comments, likes }: FeedPost) {
  const parts = [
    comments > 0 &&
      (comments === 1 ? "o 1 comentário" : `os ${formatNumber(comments)} comentários`),
    likes > 0 && (likes === 1 ? "a 1 curtida" : `as ${formatNumber(likes)} curtidas`),
  ].filter(Boolean);
  return parts.length > 0 ? ` com ${parts.join(" e ")}` : "";
}

export function MyPostsList({ initialPosts }: { initialPosts: FeedPost[] }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("recent");
  const [toDelete, setToDelete] = useState<FeedPost | null>(null);
  const [notice, setNotice] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const focusHeadingAfterClose = useRef(false);

  // Depois que o modal fecha (o fechamento devolve o foco ao botão Excluir,
  // que sumiu junto com o card), o foco vai para o título da página.
  useEffect(() => {
    if (toDelete || !focusHeadingAfterClose.current) return;
    focusHeadingAfterClose.current = false;
    headingRef.current?.focus();
  }, [toDelete]);

  const likes = posts.reduce((total, post) => total + post.likes, 0);
  const visible = posts.filter(
    (post) => filter === "all" || post.category === filter,
  );
  if (sort === "likes") visible.sort((a, b) => b.likes - a.likes);
  if (sort === "comments") visible.sort((a, b) => b.comments - a.comments);

  // Sem API ainda: a publicação só sai da lista desta tela.
  function confirmDelete() {
    if (!toDelete) return;
    setPosts(posts.filter((post) => post.id !== toDelete.id));
    setNotice(`"${toDelete.title}" foi excluída.`);
    focusHeadingAfterClose.current = true;
    setToDelete(null);
  }

  return (
    <>
      {/* No celular, o nome da tela já está na barra do topo. */}
      <div className="flex flex-col gap-1 max-lg:sr-only">
        <h1 ref={headingRef} tabIndex={-1} className="type-large outline-none">
          Minhas publicações
        </h1>
        {posts.length > 0 && (
          <p className="type-meta text-text-secondary">
            {formatCount(posts.length, "publicação", "publicações")},{" "}
            {formatCount(likes, "curtida recebida", "curtidas recebidas")}
          </p>
        )}
      </div>
      <p role="status" className="sr-only">
        {notice}
      </p>

      {posts.length === 0 ? (
        <div className="max-lg:p-4">
          <EmptyState
            icon={FilePen}
            title="Você ainda não publicou"
            description="Conte uma ideia de jogo, sugira uma atualização ou relate um problema em um jogo que você joga."
            action={
              <Link
                href={ROUTES.newPost}
                className={buttonClasses({ variant: "accent" })}
              >
                <Plus aria-hidden />
                Fazer primeira publicação
              </Link>
            }
          />
        </div>
      ) : (
        <section aria-label="Publicações" className="flex flex-col lg:gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default bg-surface-default px-4 pt-2 pb-3 lg:bg-transparent lg:px-0 lg:py-0">
            <Tabs
              label="Filtrar por categoria"
              items={FILTERS}
              value={filter}
              onChange={setFilter}
            />
            <FilterSelect
              label="Ordenar"
              options={SORTS}
              value={sort}
              onChange={(value) => setSort(value as Sort)}
              required
              className="max-lg:hidden"
            />
          </div>

          {visible.length > 0 ? (
            <ul className="flex flex-col gap-2 py-2 lg:gap-0 lg:divide-y lg:divide-border-default lg:overflow-hidden lg:rounded-2xl lg:border lg:border-border-default lg:py-0">
              {visible.map((post) => (
                <li key={post.id}>
                  <PostCard
                    post={post}
                    href={postHref(post.id)}
                    onEdit={() => router.push(editPostHref(post.id))}
                    onDelete={() => setToDelete(post)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-meta rounded-2xl bg-surface-default px-6 py-10 text-center text-text-secondary lg:border lg:border-border-default">
              Nenhuma publicação nesta categoria.
            </p>
          )}
        </section>
      )}

      <Modal
        open={toDelete !== null}
        onClose={() => setToDelete(null)}
        title="Excluir publicação?"
        actions={
          <>
            <Button variant="ghost" onClick={() => setToDelete(null)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Excluir publicação
            </Button>
          </>
        }
      >
        {toDelete &&
          `"${toDelete.title}" será apagada${describeLosses(toDelete)}. Isso não pode ser desfeito.`}
      </Modal>
    </>
  );
}
