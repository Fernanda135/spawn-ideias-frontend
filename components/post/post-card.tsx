"use client";

import { MessageSquare, Pencil, Trash2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { LikeButton } from "@/components/ui/like-button";
import { CategoryTag } from "@/components/ui/tag";
import { formatCount, formatNumber } from "@/lib/format";
import type { Category, Game, Person } from "@/lib/types";
import { GameReference, SuggestedGenre } from "./post-parts";

export type Post = {
  author: Person;
  timeLabel: string;
  category: Category;
  title: string;
  body: string;
  imageUrl?: string;
  game?: Game;
  suggestedGenre?: string;
  likes: number;
  liked?: boolean;
  comments: number;
};

type PostCardProps = {
  post: Post;
  /** Página da publicação; o título vira link para ela. */
  href?: string;
  /** false na página do jogo, onde o jogo já está no topo. */
  showGame?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
};

export function PostCard({
  post,
  href,
  showGame = true,
  onEdit,
  onDelete,
}: PostCardProps) {
  return (
    <article className="@container bg-surface-default">
      <div className="flex flex-col gap-2.5 p-4 @xl:gap-3 @xl:p-5">
        <header className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 @max-xl:w-full">
            <Avatar person={post.author} size="xs" />
            <span className="type-meta">{post.author.name}</span>
            <span className="type-caption text-text-tertiary">
              {post.timeLabel}
            </span>
          </div>
          <CategoryTag category={post.category} />
        </header>

        <div className="flex flex-col gap-2.5 @xl:flex-row @xl:items-center">
          {post.imageUrl && (
            <div className="relative h-34.5 w-full shrink-0 overflow-hidden rounded-[10px] @xl:w-1/2">
              <Image
                src={post.imageUrl}
                alt={`Imagem da publicação: ${post.title}`}
                fill
                sizes="(min-width: 640px) 360px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="type-title font-sans">
              {href ? (
                <Link
                  href={href}
                  className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  {post.title}
                </Link>
              ) : (
                post.title
              )}
            </h3>
            <p className="line-clamp-2 text-text-secondary">{post.body}</p>
          </div>
        </div>

        {showGame && post.game && <GameReference game={post.game} />}
        {post.suggestedGenre && <SuggestedGenre genre={post.suggestedGenre} />}

        <footer className="flex items-center gap-2.5 @xl:gap-5">
          <LikeButton
            initialCount={post.likes}
            initialLiked={post.liked}
            variant="responsive"
          />
          <span className="type-meta inline-flex min-h-7.5 items-center gap-1.5 rounded-lg bg-surface-subtle px-2.5 text-text-secondary @xl:bg-transparent @xl:px-0">
            <MessageSquare aria-hidden className="size-4" />
            <span className="@xl:hidden">
              {formatNumber(post.comments)}
              <span className="sr-only"> comentários</span>
            </span>
            <span className="@max-xl:hidden">
              {formatCount(post.comments, "comentário", "comentários")}
            </span>
          </span>
          <div className="ml-auto flex gap-1 @xl:gap-5">
            {onEdit && (
              <PostAction icon={Pencil} label="Editar" onClick={onEdit} />
            )}
            {onDelete && (
              <PostAction
                icon={Trash2}
                label="Excluir"
                onClick={onDelete}
                danger
              />
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}

type PostActionProps = {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  danger?: boolean;
};

function PostAction({ icon: Icon, label, onClick, danger }: PostActionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`type-meta inline-flex min-h-7.5 min-w-7.5 cursor-pointer items-center justify-center gap-1.5 rounded-lg hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary ${danger ? "text-feedback-danger" : "text-text-secondary"}`}
    >
      <Icon aria-hidden className="size-4.5 @xl:size-4" />
      <span className="@max-xl:sr-only">{label}</span>
    </button>
  );
}
