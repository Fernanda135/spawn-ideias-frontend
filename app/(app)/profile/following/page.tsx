import { Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageBackLink } from "@/components/layout/back-link";
import { OwnMobileBars } from "@/components/layout/own-mobile-bars";
import { MobilePageBar } from "@/components/layout/top-bar";
import { FollowingList } from "@/components/profile/following-list";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { FOLLOWING } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Desenvolvedores que você segue | Spawn Ideias",
};

export default function FollowingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl lg:p-6">
      <OwnMobileBars top />
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Desenvolvedores que você segue"
          titleAs="p"
          backHref={ROUTES.profile}
        />
      </div>
      <PageBackLink fallbackHref={ROUTES.profile}>Meu perfil</PageBackLink>
      <div className="mb-5 flex flex-col gap-1 max-lg:sr-only">
        <h1 className="type-large">Desenvolvedores que você segue</h1>
        <p className="type-meta text-text-secondary">
          Você recebe as publicações e respostas deles no feed Seguindo.
        </p>
      </div>
      <div className="max-lg:p-4">
        {FOLLOWING.length > 0 ? (
          <FollowingList developers={FOLLOWING} />
        ) : (
          <EmptyState
            icon={Users}
            title="Você ainda não segue ninguém"
            description="Siga desenvolvedores para ver as publicações e respostas deles no feed Seguindo."
            action={
              <Link href={ROUTES.developers} className={buttonClasses({ variant: "soft" })}>
                Ver desenvolvedores
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
