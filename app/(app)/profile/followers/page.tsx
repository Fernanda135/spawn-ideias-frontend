import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { Avatar } from "@/components/ui/avatar";
import { formatCount } from "@/lib/format";
import { CURRENT_USER, getMyStudio, MY_FOLLOWERS } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Seguidores | Spawn Ideias" };

export default function FollowersPage() {
  // Só desenvolvedores têm seguidores.
  const studio = getMyStudio();
  if (!studio) notFound();

  return (
    <div data-own-mobile-top-bar className="mx-auto w-full max-w-6xl lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title="Seguidores" titleAs="p" backHref={ROUTES.profile} />
      </div>
      <PageBackLink fallbackHref={ROUTES.profile}>Meu perfil</PageBackLink>
      <div className="mb-5 flex flex-col gap-1 max-lg:sr-only">
        <h1 className="type-large">Seguidores</h1>
        <p className="type-meta text-text-secondary">
          {formatCount(studio.developer.followers, "pessoa acompanha", "pessoas acompanham")}{" "}
          a {CURRENT_USER.name}
        </p>
      </div>
      <div className="max-lg:p-4">
        <ul className="flex flex-col divide-y divide-border-default overflow-hidden rounded-2xl border border-border-default bg-surface-default">
          {MY_FOLLOWERS.map((follower) => (
            <li key={follower.name} className="flex items-center gap-3 px-4 py-3 lg:px-5">
              <Avatar person={follower} />
              <div className="min-w-0">
                <p className="type-label truncate">{follower.name}</p>
                <p className="type-caption text-text-tertiary">
                  Jogador, segue desde {follower.since}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
