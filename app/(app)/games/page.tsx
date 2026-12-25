import type { Metadata } from "next";

export const metadata: Metadata = { title: "Jogos | Spawn Ideias" };

export default function GamesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Jogos</h1>
    </div>
  );
}
