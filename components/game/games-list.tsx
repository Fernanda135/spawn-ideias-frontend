"use client";

import { SearchX } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { FilterSelect } from "@/components/ui/filter-select";
import { Tabs } from "@/components/ui/tabs";
import type { GameWithPosts } from "@/lib/mock-data";
import { gameHref } from "@/lib/routes";
import { GameCard } from "./game-card";

type GamesTab = "popular" | "recent" | "external";

const TABS: { value: GamesTab; label: string }[] = [
  { value: "popular", label: "Mais comentados" },
  { value: "recent", label: "Recentes" },
  { value: "external", label: "Externos" },
];

export function GamesList({ games }: { games: GameWithPosts[] }) {
  const [tab, setTab] = useState<GamesTab>("popular");
  const [genre, setGenre] = useState("");

  // Só os gêneros que têm jogo, para o filtro nunca levar a uma lista vazia
  // sozinho.
  const genreOptions = [...new Set(games.map((game) => game.genre))]
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .map((name) => ({ value: name, label: name }));

  const visible = games
    .filter((game) => tab !== "external" || !game.developer)
    .filter((game) => !genre || game.genre === genre)
    .sort((a, b) =>
      tab === "recent" ? a.addedDaysAgo - b.addedDaysAgo : b.posts - a.posts,
    );

  return (
    <section aria-label="Lista de jogos" className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs label="Ordenar jogos" items={TABS} value={tab} onChange={setTab} />
        <FilterSelect
          label="Gênero"
          options={genreOptions}
          value={genre}
          onChange={setGenre}
          className="w-fit"
        />
      </div>

      {visible.length > 0 ? (
        // Celular: 2 colunas que dividem a largura. Desktop: capas de 240 px,
        // quantas couberem (4 na tela larga), sem esticar.
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-[repeat(auto-fill,15rem)] lg:gap-x-5">
          {visible.map((game) => (
            <li key={game.id} className="flex">
              <GameCard
                game={game}
                posts={game.posts}
                href={gameHref(game.id)}
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw"
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={SearchX}
          title="Nenhum jogo por aqui"
          description={
            tab === "external"
              ? `Nenhum jogo externo de ${genre}.`
              : `Nenhum jogo de ${genre}.`
          }
          action={
            <Button variant="soft" onClick={() => setGenre("")}>
              Limpar filtro
            </Button>
          }
        />
      )}
    </section>
  );
}
