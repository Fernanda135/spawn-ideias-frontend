import type { Metadata } from "next";
import { GamesList } from "@/components/game/games-list";
import { GAMES } from "@/lib/mock-data";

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
      <GamesList games={GAMES} />
    </div>
  );
}
