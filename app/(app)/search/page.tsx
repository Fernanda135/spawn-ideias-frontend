import type { Metadata } from "next";

export const metadata: Metadata = { title: "Buscar | Spawn Ideias" };

export default function SearchPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Buscar</h1>
    </div>
  );
}
