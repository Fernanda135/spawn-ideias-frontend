"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { ReactNode } from "react";
import { SIDEBAR_ITEM_CLASSES } from "./sidebar-item-classes";

export type NavLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
  /** Outras seções que contam como esta, como Minhas publicações no Perfil. */
  alsoActiveOn?: string[];
};

type LinkViewProps = NavLinkProps & { active: boolean };

function useIsActive(href: string, alsoActiveOn: string[] = []) {
  const pathname = usePathname();
  return [href, ...alsoActiveOn].some(
    (path) =>
      pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)),
  );
}

function SidebarLinkView({ href, label, icon, active }: LinkViewProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={SIDEBAR_ITEM_CLASSES}
    >
      {icon}
      {label}
    </Link>
  );
}

function BottomNavLinkView({ href, label, icon, active }: LinkViewProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="type-caption flex flex-col items-center gap-0.5 rounded-lg text-navigation-text focus-visible:outline-2 focus-visible:outline-accent-lime aria-[current=page]:text-navigation-active-text"
    >
      <span
        className={`flex h-6.5 w-11 items-center justify-center rounded-full [&_svg]:size-5 ${active ? "bg-navigation-active-bg" : ""}`}
      >
        {icon}
      </span>
      {label}
    </Link>
  );
}

function ActiveSidebarLink(props: NavLinkProps) {
  return (
    <SidebarLinkView
      {...props}
      active={useIsActive(props.href, props.alsoActiveOn)}
    />
  );
}

function ActiveBottomNavLink(props: NavLinkProps) {
  return (
    <BottomNavLinkView
      {...props}
      active={useIsActive(props.href, props.alsoActiveOn)}
    />
  );
}

// Em rotas com parâmetro dinâmico (como /posts/[id]) o caminho só é conhecido
// na hora do acesso, e usePathname espera por ele. O Suspense mostra o link
// sem destaque enquanto isso, para o resto da página não ficar esperando.
export function SidebarLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<SidebarLinkView {...props} active={false} />}>
      <ActiveSidebarLink {...props} />
    </Suspense>
  );
}

export function BottomNavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<BottomNavLinkView {...props} active={false} />}>
      <ActiveBottomNavLink {...props} />
    </Suspense>
  );
}
