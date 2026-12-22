"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SIDEBAR_ITEM_CLASSES } from "./sidebar-item-classes";

export type NavLinkProps = { href: string; label: string; icon: ReactNode };

function useIsActive(href: string) {
  const pathname = usePathname();
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function SidebarLink({ href, label, icon }: NavLinkProps) {
  const active = useIsActive(href);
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

export function BottomNavLink({ href, label, icon }: NavLinkProps) {
  const active = useIsActive(href);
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
