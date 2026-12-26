"use client";

import { Users } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/ui/cards";
import { Tabs } from "@/components/ui/tabs";
import type { Developer } from "@/lib/mock-data";
import { DeveloperCard } from "./developer-card";

type DevelopersTab = "popular" | "new" | "following";

const TABS: { value: DevelopersTab; label: string }[] = [
  { value: "popular", label: "Mais seguidos" },
  { value: "new", label: "Novos" },
  { value: "following", label: "Que você segue" },
];

export function DevelopersList({ developers }: { developers: Developer[] }) {
  const [tab, setTab] = useState<DevelopersTab>("popular");
  // Sem API, seguir muda só na tela. Fica aqui, e não em cada cartão, para
  // não se perder quando o cartão sai e volta ao trocar de aba.
  const [following, setFollowing] = useState(
    () => new Set(developers.filter((item) => item.following).map((item) => item.id)),
  );
  // "Que você segue" mostra quem era seguido ao abrir a aba: deixar de seguir
  // ali não tira o cartão da tela, para dar para desfazer.
  const [followingWhenOpened, setFollowingWhenOpened] = useState(following);

  function changeTab(next: DevelopersTab) {
    setTab(next);
    setFollowingWhenOpened(following);
  }

  function toggle(id: string, follow: boolean) {
    const next = new Set(following);
    if (follow) next.add(id);
    else next.delete(id);
    setFollowing(next);
  }

  const visible = developers
    .filter((item) => tab !== "following" || followingWhenOpened.has(item.id))
    .sort((a, b) =>
      tab === "new" ? a.joinedDaysAgo - b.joinedDaysAgo : b.followers - a.followers,
    );

  return (
    <section aria-label="Lista de desenvolvedores" className="flex flex-col gap-4 lg:gap-5">
      <Tabs label="Mostrar desenvolvedores" items={TABS} value={tab} onChange={changeTab} />
      {visible.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4 xl:grid-cols-3">
          {visible.map((item) => (
            <li key={item.id} className="flex [&>article]:flex-1">
              <DeveloperCard
                developer={item}
                bio={item.bio}
                followers={item.followers}
                games={item.games}
                href={item.href}
                initialFollowing={item.following}
                following={following.has(item.id)}
                onFollowChange={(follow) => toggle(item.id, follow)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={Users}
          title="Você ainda não segue ninguém"
          description="Siga desenvolvedores para ver as publicações e respostas deles no feed Seguindo."
        />
      )}
    </section>
  );
}
