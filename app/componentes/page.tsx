import type { Metadata } from "next";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { Sidebar } from "@/components/layout/sidebar";
import {
  MobilePageBar,
  MobileTopBar,
  TopBar,
} from "@/components/layout/top-bar";
import { Showcase } from "./showcase";

export const metadata: Metadata = { title: "Componentes | Spawn Ideias" };

const FOLLOWING = [
  { name: "Lumen Studio", initials: "LS", href: "/desenvolvedores/lumen-studio" },
  { name: "Vela Jogos", initials: "VJ", href: "/desenvolvedores/vela-jogos" },
];

/** Catálogo dos componentes, com dados de exemplo. */
export default function ComponentsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <h1 className="type-large">Componentes</h1>
      <Showcase />
      <section className="flex flex-col gap-4">
        <h2 className="type-medium">Navegação</h2>
        <TopBar user={{ name: "Marina Alves", initials: "MA" }} />
        <div className="flex flex-wrap gap-6">
          <div className="h-150">
            <Sidebar role="player" following={FOLLOWING} />
          </div>
          <div className="h-150">
            <Sidebar role="developer" following={FOLLOWING} />
          </div>
          <div className="flex w-97.5 max-w-full flex-col gap-4">
            <MobileTopBar />
            <MobilePageBar title="Título" backHref="/" />
            <BottomNavigation role="player" />
            <BottomNavigation role="developer" />
          </div>
        </div>
      </section>
    </main>
  );
}
