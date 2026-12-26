import { ArrowLeft, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ROUTES } from "@/lib/routes";
import type { Person } from "@/lib/types";
import { BackLink } from "./back-link";
import { ThemeToggle } from "./theme-toggle";

const BAR_CLASSES =
  "flex items-center border-b border-border-default bg-surface-default";
const PLAIN_ICON_CLASSES =
  "flex size-10 items-center justify-center rounded-[10px] hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-primary [&_svg]:size-5";

export function SearchForm() {
  return (
    <form role="search" action={ROUTES.search} className="relative w-full max-w-120">
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary"
      />
      <input
        type="search"
        name="q"
        aria-label="Buscar jogos, publicações ou desenvolvedores"
        placeholder="Buscar jogos, publicações ou desenvolvedores"
        className="h-10 w-full rounded-[10px] bg-surface-subtle pr-3 pl-9.5 placeholder:text-text-tertiary focus-visible:outline-2 focus-visible:outline-brand-primary max-sm:text-base"
      />
    </form>
  );
}

export function TopBar({ user }: { user: Person }) {
  return (
    <header className={`${BAR_CLASSES} gap-3 px-6 py-3`}>
      <SearchForm />
      <Link
        href={ROUTES.newPost}
        className={buttonClasses({
          variant: "accent",
          className: "ml-auto shrink-0",
        })}
      >
        <Plus aria-hidden />
        Nova publicação
      </Link>
      <ThemeToggle />
      <Link
        href={ROUTES.profile}
        aria-label="Meu perfil"
        className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
      >
        <Avatar person={user} />
      </Link>
    </header>
  );
}

export function MobileTopBar() {
  return (
    <header className={`${BAR_CLASSES} h-14 px-4`}>
      <Link href={ROUTES.home} className="mr-auto">
        <Logo className="w-21" />
      </Link>
      <Link
        href={ROUTES.search}
        aria-label="Buscar"
        className={PLAIN_ICON_CLASSES}
      >
        <Search aria-hidden />
      </Link>
      <ThemeToggle className="border-transparent" />
    </header>
  );
}

type MobilePageBarProps = {
  title: string;
  /** Use "p" quando a página já tem o próprio h1. */
  titleAs?: "h1" | "p";
  /** Para onde voltar quando não há página anterior no app. Sem ele, a
   * barra não tem botão de voltar (como no Perfil, que é uma seção). */
  backHref?: string;
  /** "close" (✕) para telas de edição, que se fecham em vez de voltar. */
  backIcon?: "arrow" | "close";
  action?: ReactNode;
};

export function MobilePageBar({
  title,
  titleAs: Title = "h1",
  backHref,
  backIcon = "arrow",
  action,
}: MobilePageBarProps) {
  const isClose = backIcon === "close";
  return (
    <header className={`${BAR_CLASSES} h-14 gap-1 px-2 ${backHref ? "" : "pl-4"}`}>
      {backHref && (
        <BackLink
          fallbackHref={backHref}
          aria-label={isClose ? "Fechar" : "Voltar"}
          className={PLAIN_ICON_CLASSES}
        >
          {isClose ? <X aria-hidden /> : <ArrowLeft aria-hidden />}
        </BackLink>
      )}
      <Title className="type-title mr-auto truncate font-sans">{title}</Title>
      {action}
    </header>
  );
}
