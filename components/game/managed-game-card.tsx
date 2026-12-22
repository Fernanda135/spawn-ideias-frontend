"use client";

import Image from "next/image";
import { Tag } from "@/components/ui/tag";
import { formatCount } from "@/lib/format";
import type { Game } from "@/lib/types";

type ManagedGameCardProps = {
  game: Game;
  description: string;
  suggestions: number;
  complaints: number;
  /** Publicações que o desenvolvedor ainda não comentou. */
  unanswered: number;
  onEdit: () => void;
  onDelete: () => void;
};

/** Cartão de "Meus jogos", na visão do desenvolvedor. */
export function ManagedGameCard({
  game,
  description,
  suggestions,
  complaints,
  unanswered,
  onEdit,
  onDelete,
}: ManagedGameCardProps) {
  const actionClasses =
    "type-meta cursor-pointer rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

  return (
    <article className="flex flex-col gap-3.5 rounded-2xl border border-border-default bg-surface-default p-4">
      <div className="flex gap-3.5">
        <Image
          src={game.coverUrl}
          alt=""
          width={84}
          height={112}
          className="h-28 w-21 shrink-0 rounded-[10px] object-cover"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <Tag>{game.genre}</Tag>
          <h3 className="type-medium">{game.name}</h3>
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
        <span className="type-meta mr-auto text-brand-link">
          {unanswered > 0 && `${unanswered} sem comentário seu`}
        </span>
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
