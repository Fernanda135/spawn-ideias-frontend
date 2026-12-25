import type { Metadata } from "next";

export const metadata: Metadata = { title: "Meus jogos | Spawn Ideias" };

export default function MyGamesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Meus jogos</h1>
    </div>
  );
}
