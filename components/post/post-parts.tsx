import Image from "next/image";
import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import type { Game, Person } from "@/lib/types";

export function GameReference({ game }: { game: Game }) {
  return (
    <div className="flex items-center gap-3 rounded-[10px] bg-surface-subtle p-2">
      <Image
        src={game.coverUrl}
        alt=""
        width={44}
        height={44}
        className="size-11 rounded-md object-cover"
      />
      <div className="min-w-0">
        <p className="type-label truncate">{game.name}</p>
        <p className="type-caption truncate text-text-tertiary">
          {game.genre}, por {game.developer}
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

type DeveloperReplyProps = { developer: Person; children: ReactNode };

/** Resumo da resposta do desenvolvedor, exibido dentro da publicação. */
export function DeveloperReply({ developer, children }: DeveloperReplyProps) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-brand-developer-tag bg-brand-soft px-3 py-2.5">
      <Avatar person={developer} size="xs" shape="square" />
      <div className="min-w-0">
        <p className="type-meta">
          {developer.name}{" "}
          <span className="ml-1 text-brand-link">Desenvolvedor do jogo</span>
        </p>
        <p className="type-meta text-text-secondary">{children}</p>
      </div>
    </div>
  );
}
