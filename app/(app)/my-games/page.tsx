import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MyGamesList } from "@/components/game/my-games-list";
import { MobilePageBar, PLAIN_ICON_CLASSES } from "@/components/layout/top-bar";
import { getMyStudio } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Meus jogos | Spawn Ideias" };

export default function MyGamesPage() {
  // Só desenvolvedores têm jogos.
  const studio = getMyStudio();
  if (!studio) notFound();

  return (
    <div
      data-own-mobile-top-bar
      className="mx-auto flex w-full max-w-6xl flex-col gap-3 lg:gap-5 lg:p-6"
    >
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Meus jogos"
          titleAs="p"
          backHref={ROUTES.profile}
          action={
            <Link href={ROUTES.newGame} aria-label="Cadastrar jogo" className={PLAIN_ICON_CLASSES}>
              <Plus aria-hidden />
            </Link>
          }
        />
      </div>
      <div className="flex flex-col gap-3 max-lg:px-4 lg:gap-5">
        <MyGamesList studioName={studio.developer.name} initialGames={studio.games} />
      </div>
    </div>
  );
}
