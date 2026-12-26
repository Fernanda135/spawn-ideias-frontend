import type { Metadata } from "next";
import { PageBackLink } from "@/components/layout/back-link";
import { OwnMobileBars } from "@/components/layout/own-mobile-bars";
import { MobilePageBar } from "@/components/layout/top-bar";
import { EditProfileForm } from "@/components/profile/edit-profile-form";
import { CURRENT_USER } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Editar perfil | Spawn Ideias" };

export default function EditProfilePage() {
  return (
    <div className="mx-auto w-full max-w-6xl lg:p-6">
      <OwnMobileBars top />
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Editar perfil"
          titleAs="p"
          backHref={ROUTES.profile}
          backIcon="close"
        />
      </div>
      <PageBackLink fallbackHref={ROUTES.profile}>Meu perfil</PageBackLink>
      <div className="flex max-w-xl flex-col gap-5 bg-surface-default p-4 sm:p-6 lg:rounded-2xl lg:border lg:border-border-default lg:p-8">
        <h1 className="type-large max-lg:sr-only">Editar perfil</h1>
        <EditProfileForm user={CURRENT_USER} />
      </div>
    </div>
  );
}
