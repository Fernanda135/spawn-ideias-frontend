"use client";

import { Check, UserPlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { formatCount } from "@/lib/format";
import type { Person } from "@/lib/types";

type DeveloperCardProps = {
  developer: Person;
  bio: string;
  /** Seguidores como estão salvos (já contando o usuário, se ele segue). */
  followers: number;
  games: number;
  /** Página do desenvolvedor; o nome vira link para ela. */
  href?: string;
  /** Se o usuário seguia quando a página abriu. */
  initialFollowing?: boolean;
  /** Para quem guarda o estado fora (a lista, que troca de aba): o estado
   * atual. Sem ele, o cartão guarda o próprio. */
  following?: boolean;
  onFollowChange?: (following: boolean) => void;
};

export function DeveloperCard({
  developer,
  bio,
  followers,
  games,
  href,
  initialFollowing = false,
  following: controlledFollowing,
  onFollowChange,
}: DeveloperCardProps) {
  const [ownFollowing, setOwnFollowing] = useState(initialFollowing);
  const following = controlledFollowing ?? ownFollowing;
  const followerCount = followers + Number(following) - Number(initialFollowing);

  function toggleFollow() {
    setOwnFollowing(!following);
    onFollowChange?.(!following);
  }

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border-default bg-surface-default p-5">
      <div className="flex items-center gap-3">
        <Avatar person={developer} size="md" shape="square" />
        <div className="min-w-0">
          <h3 className="type-label font-sans">
            {href ? (
              <Link
                href={href}
                className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                {developer.name}
              </Link>
            ) : (
              developer.name
            )}
          </h3>
          <p className="type-caption text-text-tertiary">
            {formatCount(followerCount, "seguidor", "seguidores")},{" "}
            {formatCount(games, "jogo", "jogos")}
          </p>
        </div>
      </div>
      <p className="flex-1 text-text-secondary">{bio}</p>
      <Button
        variant={following ? "outline" : "soft"}
        aria-pressed={following}
        onClick={toggleFollow}
        className="w-full"
      >
        {following ? <Check aria-hidden /> : <UserPlus aria-hidden />}
        {following ? "Seguindo" : "Seguir"}
        <span className="sr-only"> {developer.name}</span>
      </Button>
    </article>
  );
}
