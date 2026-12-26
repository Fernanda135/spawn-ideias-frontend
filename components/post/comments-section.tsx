"use client";

import { SendHorizontal } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { formatCount, formatTimeAgo } from "@/lib/format";
import type { PostComment } from "@/lib/mock-data";
import { COMMENTS_ANCHOR } from "@/lib/routes";
import type { Person } from "@/lib/types";
import { Comment } from "./comment";

type Order = "top" | "recent";

const ORDERS: { value: Order; label: string }[] = [
  { value: "top", label: "Mais curtidos" },
  { value: "recent", label: "Recentes" },
];

type CommentsSectionProps = {
  className: string;
  /** Total de comentários da publicação, não só os carregados. */
  total: number;
  initialComments: PostComment[];
  currentUser: Person;
  /** Comentários de quem desenvolve o jogo ganham destaque. */
  gameDeveloper?: string;
};

export function CommentsSection({
  className,
  total,
  initialComments,
  currentUser,
  gameDeveloper,
}: CommentsSectionProps) {
  const [comments, setComments] = useState(initialComments);
  const [order, setOrder] = useState<Order>("top");
  const [draft, setDraft] = useState("");
  const count = total + comments.length - initialComments.length;

  const sorted = [...comments].sort((a, b) =>
    order === "top" ? b.likes - a.likes : a.minutesAgo - b.minutesAgo,
  );

  // Sem API ainda: o comentário só entra na lista desta tela.
  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setComments([
      {
        id: crypto.randomUUID(),
        author: currentUser,
        minutesAgo: 0,
        body,
        likes: 0,
      },
      ...comments,
    ]);
    setDraft("");
    setOrder("recent");
  }

  return (
    <section
      id={COMMENTS_ANCHOR}
      aria-labelledby="comments-title"
      // Ao abrir pelo link #comentarios, não fica atrás da barra fixa do topo.
      className={`flex scroll-mt-20 flex-col gap-4 p-4 max-lg:pb-24 lg:p-6 ${className}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <h2 id="comments-title" className="type-medium">
          {formatCount(count, "comentário", "comentários")}
        </h2>
        <Tabs
          label="Ordenar comentários"
          items={ORDERS}
          value={order}
          onChange={setOrder}
        />
      </div>

      {/* Desktop: caixa de comentário no topo da lista. */}
      <form
        onSubmit={addComment}
        className="flex gap-3 max-lg:hidden"
      >
        <Avatar person={currentUser} />
        <div className="flex flex-1 flex-col gap-2 rounded-xl border border-border-strong p-3 focus-within:border-brand-primary focus-within:ring-1 focus-within:ring-brand-primary focus-within:ring-inset">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="Escreva um comentário"
            placeholder="Escreva um comentário"
            rows={2}
            className="resize-none bg-transparent outline-none placeholder:text-text-tertiary"
          />
          <Button
            type="submit"
            size="sm"
            disabled={!draft.trim()}
            className="self-end"
          >
            Comentar
          </Button>
        </div>
      </form>

      {sorted.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {sorted.map((comment) => (
            <li key={comment.id}>
              <Comment
                author={comment.author}
                timeLabel={formatTimeAgo(comment.minutesAgo)}
                body={comment.body}
                likes={comment.likes}
                liked={comment.liked}
                fromDeveloper={comment.author.name === gameDeveloper}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="type-meta py-6 text-center text-text-secondary">
          Ninguém comentou ainda. Comece a conversa.
        </p>
      )}

      {/* Celular: campo fixo no rodapé, no lugar da navegação inferior. */}
      <form
        onSubmit={addComment}
        className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-2 border-t border-border-default bg-surface-default px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
      >
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label="Escreva um comentário"
          placeholder="Escreva um comentário"
          className="h-10 min-w-0 flex-1 rounded-full bg-surface-subtle px-4 text-base placeholder:text-text-tertiary focus-visible:outline-2 focus-visible:outline-brand-primary"
        />
        <button
          type="submit"
          aria-label="Enviar comentário"
          disabled={!draft.trim()}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand-link hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizontal aria-hidden className="size-5" />
        </button>
      </form>
    </section>
  );
}
