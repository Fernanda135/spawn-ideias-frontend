"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { formatCount } from "@/lib/format";
import type { Person } from "@/lib/types";

type DeveloperCardProps = {
  developer: Person;
  bio: string;
  followers: number;
  games: number;
  initialFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
};

export function DeveloperCard({
  developer,
  bio,
  followers,
  games,
  initialFollowing = false,
  onFollowChange,
}: DeveloperCardProps) {
  const [following, setFollowing] = useState(initialFollowing);
  const followerCount = followers + Number(following) - Number(initialFollowing);

  function toggleFollow() {
    setFollowing(!following);
    onFollowChange?.(!following);
  }

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border-default bg-surface-default p-5">
      <div className="flex items-center gap-3">
        <Avatar person={developer} size="md" shape="square" />
        <div className="min-w-0">
          <h3 className="type-label font-sans">{developer.name}</h3>
          <p className="type-caption text-text-tertiary">
            {formatCount(followerCount, "seguidor", "seguidores")},{" "}
            {formatCount(games, "jogo", "jogos")}
          </p>
        </div>
      </div>
      <p className="text-text-secondary">{bio}</p>
      <Button
        variant={following ? "outline" : "soft"}
        onClick={toggleFollow}
        className="w-full"
      >
        {following ? <Check aria-hidden /> : <Plus aria-hidden />}
        {following ? "Seguindo" : "Seguir"}
      </Button>
    </article>
  );
}
