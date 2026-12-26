import type { Metadata } from "next";
import { DevelopersList } from "@/components/game/developers-list";
import { PLATFORM_DEVELOPERS } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Desenvolvedores | Spawn Ideias" };

export default function DevelopersPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-4 lg:gap-5 lg:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="type-large">Desenvolvedores</h1>
        <p className="type-meta text-text-secondary max-lg:hidden">
          Siga para acompanhar os jogos e as respostas de cada estúdio
        </p>
      </div>
      <DevelopersList developers={PLATFORM_DEVELOPERS} />
    </div>
  );
}
