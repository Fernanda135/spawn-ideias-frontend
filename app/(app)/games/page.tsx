import type { Metadata } from "next";
import { GameCard } from "@/components/game/game-card";
import { GAMES } from "@/lib/mock-data";
import { gameHref } from "@/lib/routes";

export const metadata: Metadata = { title: "Jogos | Spawn Ideias" };

export default function GamesPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4 lg:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="type-large">Jogos</h1>
        <p className="type-meta text-text-secondary max-lg:hidden">
          Cadastrados por desenvolvedores ou adicionados pela comunidade
        </p>
      </div>
      {/* Celular: 2 colunas que dividem a largura. Desktop: capas de 240 px,
          quantas couberem (4 na tela larga), sem esticar. */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-[repeat(auto-fill,15rem)] lg:gap-x-5">
        {GAMES.map((game) => (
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
    </div>
  );
}
