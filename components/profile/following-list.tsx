"use client";

import { Check, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { formatCount } from "@/lib/format";
import type { FollowedDeveloper } from "@/lib/mock-data";

// Sem API ainda: deixar de seguir só muda nesta tela. O desenvolvedor fica na
// lista com "Seguir", para dar para desfazer.
export function FollowingList({ developers }: { developers: FollowedDeveloper[] }) {
  const [unfollowed, setUnfollowed] = useState<string[]>([]);

  function toggle(href: string) {
    setUnfollowed(
      unfollowed.includes(href)
        ? unfollowed.filter((item) => item !== href)
        : [...unfollowed, href],
    );
  }

  return (
    <ul className="flex flex-col divide-y divide-border-default rounded-2xl border border-border-default bg-surface-default">
      {developers.map((developer) => {
        const following = !unfollowed.includes(developer.href);
        const followers = developer.followers - Number(!following);
        return (
          <li key={developer.href} className="flex items-center gap-3 p-3 lg:px-4">
            <Avatar person={developer} shape="square" />
            <div className="min-w-0 flex-1">
              <Link
                href={developer.href}
                className="type-label block truncate rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
              >
                {developer.name}
              </Link>
              <p className="type-caption text-text-tertiary">
                {formatCount(followers, "seguidor", "seguidores")},{" "}
                {formatCount(developer.games, "jogo", "jogos")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggle(developer.href)}
              aria-label={`${following ? "Deixar de seguir" : "Seguir"} ${developer.name}`}
              className={`type-meta inline-flex size-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:h-8 lg:w-auto lg:px-3.5 ${following ? "border border-border-strong bg-surface-default text-text-primary hover:bg-surface-subtle" : "bg-brand-soft text-brand-on-soft hover:brightness-95"}`}
            >
              {/* Celular: só o ícone; desktop: o texto. */}
              {following ? (
                <Check aria-hidden className="size-4 lg:hidden" />
              ) : (
                <Plus aria-hidden className="size-4" />
              )}
              <span aria-hidden className="max-lg:hidden">
                {following ? "Deixar de seguir" : "Seguir"}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
