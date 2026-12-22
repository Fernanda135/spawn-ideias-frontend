import { Avatar } from "@/components/ui/avatar";
import { LikeButton } from "@/components/ui/like-button";
import { Tag } from "@/components/ui/tag";
import type { Person } from "@/lib/types";

type CommentProps = {
  author: Person;
  timeLabel: string;
  body: string;
  likes: number;
  liked?: boolean;
  /** Destaca o comentário de quem desenvolve o jogo. */
  fromDeveloper?: boolean;
};

export function Comment({
  author,
  timeLabel,
  body,
  likes,
  liked,
  fromDeveloper = false,
}: CommentProps) {
  return (
    <article
      className={`flex gap-3 ${fromDeveloper ? "rounded-xl bg-brand-soft p-3.5" : ""}`}
    >
      <Avatar person={author} shape={fromDeveloper ? "square" : "circle"} />
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="type-label">{author.name}</span>
          {fromDeveloper && <Tag tone="developer">Desenvolvedor do jogo</Tag>}
          <span className="type-caption text-text-tertiary">{timeLabel}</span>
        </header>
        <p className="my-1 wrap-anywhere">{body}</p>
        <LikeButton initialCount={likes} initialLiked={liked} />
      </div>
    </article>
  );
}
