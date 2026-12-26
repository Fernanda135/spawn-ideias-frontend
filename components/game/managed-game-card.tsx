"use client";

import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import { formatCount } from "@/lib/format";
import type { Game } from "@/lib/types";
import { GameCover } from "./game-cover";

type ManagedGameCardProps = {
  game: Game;
  description: string;
  suggestions: number;
  complaints: number;
  unanswered: number;
  /** Página para gerenciar o jogo e responder às publicações. */
  href: string;
  onEdit: () => void;
  onDelete: () => void;
};

export function ManagedGameCard({
  game,
  description,
  suggestions,
  complaints,
  unanswered,
  href,
  onEdit,
  onDelete,
}: ManagedGameCardProps) {
  const actionClasses =
    "type-meta cursor-pointer rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

  return (
    <article className="flex flex-col gap-3.5 rounded-2xl border border-border-default bg-surface-default p-4">
      <div className="flex gap-3.5">
        <GameCover
          src={game.coverUrl}
          sizes="84px"
          className="h-28 w-21 rounded-[10px]"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <Tag>{game.genre}</Tag>
          <h3 className="type-medium">
            <Link
              href={href}
              className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              {game.name}
            </Link>
          </h3>
          <p className="type-meta text-text-secondary">{description}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Tag tone="update">
          {formatCount(suggestions, "sugestão", "sugestões")}
        </Tag>
        <Tag tone="complaint">
          {formatCount(complaints, "reclamação", "reclamações")}
        </Tag>
      </div>
      <div className="flex items-center gap-3.5">
        {unanswered > 0 ? (
          <Link href={href} className={`${actionClasses} mr-auto text-brand-link`}>
            {unanswered} aguardando resposta
          </Link>
        ) : (
          <span className="type-meta mr-auto text-text-tertiary">Tudo respondido</span>
        )}
        <button
          type="button"
          onClick={onEdit}
          className={`${actionClasses} text-text-secondary`}
        >
          Editar
        </button>
        <button
          type="button"
          onClick={onDelete}
          className={`${actionClasses} text-feedback-danger`}
        >
          Excluir
        </button>
      </div>
    </article>
  );
}
