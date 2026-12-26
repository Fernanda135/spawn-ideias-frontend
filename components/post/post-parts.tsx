import { GameCover } from "@/components/game/game-cover";
import { formatGameByline } from "@/lib/format";
import type { Game } from "@/lib/types";

export function GameReference({ game }: { game: Game }) {
  return (
    <div className="flex items-center gap-3 rounded-[10px] bg-surface-subtle p-2">
      <GameCover src={game.coverUrl} sizes="44px" className="size-11 rounded-md" />
      <div className="min-w-0">
        <p className="type-label truncate">{game.name}</p>
        <p className="type-caption truncate text-text-tertiary">
          {formatGameByline(game)}
        </p>
      </div>
    </div>
  );
}

export function SuggestedGenre({ genre }: { genre: string }) {
  return (
    <p className="type-meta w-fit rounded-[10px] bg-surface-subtle px-3 py-2">
      <span className="mr-2.5 text-text-tertiary">Gênero sugerido</span>
      {genre}
    </p>
  );
}

