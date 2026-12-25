import type { Metadata } from "next";

export const metadata: Metadata = { title: "Desenvolvedores | Spawn Ideias" };

export default function DevelopersPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Desenvolvedores</h1>
    </div>
  );
}
