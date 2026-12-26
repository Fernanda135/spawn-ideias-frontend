import type { Metadata } from "next";
import { PageBackLink } from "@/components/layout/back-link";
import { OwnMobileBars } from "@/components/layout/own-mobile-bars";
import { MobilePageBar } from "@/components/layout/top-bar";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Meus comentários | Spawn Ideias" };

export default function MyCommentsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl lg:p-6">
      <OwnMobileBars top />
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Meus comentários"
          titleAs="p"
          backHref={ROUTES.profile}
        />
      </div>
      <PageBackLink fallbackHref={ROUTES.profile}>Meu perfil</PageBackLink>
      <h1 className="type-large max-lg:sr-only">Meus comentários</h1>
    </div>
  );
}
