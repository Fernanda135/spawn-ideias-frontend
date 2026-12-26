import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import { formatCount } from "@/lib/format";
import type { Game } from "@/lib/types";
import { GameCover } from "./game-cover";

type GameRowProps = { game: Game; posts: number; href: string };

/** Jogo em cartão deitado: capa pequena ao lado do texto. */
export function GameRow({ game, posts, href }: GameRowProps) {
  return (
    <Link
      href={href}
      className="group flex h-full items-center gap-4 rounded-2xl border border-border-default bg-surface-default p-3 pr-5 transition hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
    >
      <GameCover
        src={game.coverUrl}
        sizes="80px"
        className="aspect-3/4 w-20 rounded-lg"
      />
      <span className="flex min-w-0 flex-col items-start gap-1">
        <Tag>{game.genre}</Tag>
        <span className="type-title font-sans group-hover:underline">{game.name}</span>
        {game.description && (
          <span className="type-meta line-clamp-2 text-text-secondary">
            {game.description}
          </span>
        )}
        <span className="type-caption text-text-tertiary">
          {formatCount(posts, "publicação", "publicações")}
        </span>
      </span>
    </Link>
  );
}
