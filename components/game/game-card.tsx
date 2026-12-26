import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import { GameCover } from "./game-cover";
import { formatCount } from "@/lib/format";
import type { Game } from "@/lib/types";

type GameCardProps = {
  game: Game;
  posts: number;
  /** Sem ele, o card não é link (prévia no formulário do jogo). */
  href?: string;
  /** Largura em que a capa aparece, para o next/image escolher o tamanho. */
  sizes?: string;
};

/** Ocupa toda a largura disponível: quem usa define a largura (grade ou coluna). */
export function GameCard({ game, posts, href, sizes = "240px" }: GameCardProps) {
  const content = (
    <>
      <GameCover
        src={game.coverUrl}
        sizes={sizes}
        className="mb-2.5 aspect-3/4 w-full rounded-xl"
      />
      <span className="type-label group-hover:underline">{game.name}</span>
      <span className="type-meta mt-0.5 text-text-secondary">
        {game.developer ?? "Jogo externo"}
      </span>
      <span className="mt-1 flex flex-wrap items-center gap-2">
        {game.genre && <Tag>{game.genre}</Tag>}
        <span className="type-caption text-text-tertiary">
          {formatCount(posts, "publicação", "publicações")}
        </span>
      </span>
    </>
  );
  if (!href) return <div className="flex w-full flex-col">{content}</div>;
  return (
    <Link
      href={href}
      className="group flex w-full flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
    >
      {content}
    </Link>
  );
}
