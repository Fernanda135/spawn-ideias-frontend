import {
  FilePen,
  Gamepad2,
  GamepadDirectional,
  House,
  LogOut,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/(auth)/actions";
import { Logo } from "@/components/ui/logo";
import { ROUTES } from "@/lib/routes";
import type { Person, UserRole } from "@/lib/types";
import { SidebarLink } from "./nav-link";
import { SIDEBAR_ITEM_CLASSES } from "./sidebar-item-classes";

type SidebarProps = {
  role: UserRole;
  following: (Person & { href: string })[];
};

/** Navegação do desktop. Ocupa a altura do elemento pai. */
export function Sidebar({ role, following }: SidebarProps) {
  return (
    <aside className="flex h-full w-58 shrink-0 flex-col overflow-y-auto bg-navigation-background px-2.5 py-4">
      <Link
        href={ROUTES.home}
        className="mb-5 ml-2.5 w-fit rounded-sm text-text-on-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-lime"
      >
        <Logo className="w-29.5" />
      </Link>
      <nav aria-label="Principal" className="flex flex-col gap-0.5">
        <SidebarLink href={ROUTES.home} label="Início" icon={<House aria-hidden />} />
        <SidebarLink href={ROUTES.games} label="Jogos" icon={<Gamepad2 aria-hidden />} />
        <SidebarLink
          href={ROUTES.developers}
          label="Desenvolvedores"
          icon={<Users aria-hidden />}
        />
        <SidebarLink
          href={ROUTES.myPosts}
          label="Minhas publicações"
          icon={<FilePen aria-hidden />}
        />
        {role === "developer" && (
          <SidebarLink
            href={ROUTES.myGames}
            label="Meus jogos"
            icon={<GamepadDirectional aria-hidden />}
          />
        )}
      </nav>

      {following.length > 0 && (
        <nav aria-label="Desenvolvedores que você segue" className="mt-7">
          <p className="type-caption mb-2 pl-3 whitespace-nowrap text-navigation-text-muted">
            Desenvolvedores que você segue
          </p>
          {following.map(({ href, name, initials }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-9.5 items-center gap-2.5 rounded-lg px-3 text-navigation-text hover:bg-navigation-active-bg focus-visible:outline-2 focus-visible:outline-accent-lime"
            >
              <span
                aria-hidden
                className="flex size-6 shrink-0 items-center justify-center rounded-md bg-navigation-active-bg text-[0.5625rem] font-bold"
              >
                {initials}
              </span>
              <span className="truncate">{name}</span>
            </Link>
          ))}
        </nav>
      )}

      <div className="mt-auto flex flex-col gap-0.5 pt-6">
        <SidebarLink href={ROUTES.profile} label="Meu perfil" icon={<User aria-hidden />} />
        <form action={logout}>
          <button
            type="submit"
            className={`${SIDEBAR_ITEM_CLASSES} cursor-pointer`}
          >
            <LogOut aria-hidden />
            Sair
          </button>
        </form>
      </div>
    </aside>
  );
}
