import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import { formatCount } from "@/lib/format";
import type { Game } from "@/lib/types";

type GameCardProps = { game: Game; posts: number; href: string };

export function GameCard({ game, posts, href }: GameCardProps) {
  return (
    <Link
      href={href}
      className="group flex w-full max-w-60 flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
    >
      <span className="relative mb-2.5 block aspect-3/4 overflow-hidden rounded-xl">
        <Image
          src={game.coverUrl}
          alt=""
          fill
          sizes="240px"
          className="object-cover"
        />
      </span>
      <span className="type-label group-hover:underline">{game.name}</span>
      <span className="type-meta mt-0.5 text-text-secondary">
        {game.developer}
      </span>
      <span className="mt-1 flex flex-wrap items-center gap-2">
        <Tag>{game.genre}</Tag>
        <span className="type-caption text-text-tertiary">
          {formatCount(posts, "publicação", "publicações")}
        </span>
      </span>
    </Link>
  );
}
