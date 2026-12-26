import {
  Gamepad2,
  GamepadDirectional,
  House,
  Plus,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { UserRole } from "@/lib/types";
import { BottomNavLink } from "./nav-link";

export function BottomNavigation({ role }: { role: UserRole }) {
  return (
    <nav
      aria-label="Principal"
      className="grid min-h-18 grid-cols-5 items-center bg-navigation-background px-1 pb-[env(safe-area-inset-bottom)]"
    >
      <BottomNavLink href={ROUTES.home} label="Início" icon={<House aria-hidden />} />
      <BottomNavLink href={ROUTES.games} label="Jogos" icon={<Gamepad2 aria-hidden />} />
      <Link
        href={ROUTES.newPost}
        aria-label="Nova publicação"
        className="mx-auto flex h-10 w-13 items-center justify-center rounded-xl bg-accent-lime text-accent-on-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-lime"
      >
        <Plus aria-hidden className="size-5" />
      </Link>
      {role === "developer" ? (
        <BottomNavLink
          href={ROUTES.myGames}
          label="Meus jogos"
          icon={<GamepadDirectional aria-hidden />}
        />
      ) : (
        <BottomNavLink href={ROUTES.developers} label="Devs" icon={<Users aria-hidden />} />
      )}
      {/* No celular, Minhas publicações fica dentro do Perfil. */}
      <BottomNavLink
        href={ROUTES.profile}
        label="Perfil"
        icon={<User aria-hidden />}
        alsoActiveOn={[ROUTES.myPosts]}
      />
    </nav>
  );
}
