import {
  ChevronRight,
  FilePen,
  LogOut,
  MessageSquare,
  Pencil,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { logout } from "@/app/(auth)/actions";
import { OwnMobileBars } from "@/components/layout/own-mobile-bars";
import { MobilePageBar } from "@/components/layout/top-bar";
import { Avatar } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import { LinkRow } from "@/components/ui/cards";
import { Tag } from "@/components/ui/tag";
import { formatCount, formatNumber } from "@/lib/format";
import { CURRENT_USER, FOLLOWING } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Meu perfil | Spawn Ideias" };

const CARD = "rounded-2xl border border-border-default bg-surface-default";

export default function ProfilePage() {
  const user = CURRENT_USER;
  const isDeveloper = user.role === "developer";
  const stats = [
    { value: user.stats.posts, label: "publicações" },
    { value: user.stats.likes, label: "curtidas recebidas" },
    { value: user.stats.comments, label: "comentários" },
    // No celular cabem só três; o quarto já aparece na lista abaixo.
    { value: FOLLOWING.length, label: "desenvolvedores seguidos", desktopOnly: true },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 lg:gap-5 lg:p-6">
      <OwnMobileBars top />
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Meu perfil"
          titleAs="p"
          action={
            <Link
              href={ROUTES.editProfile}
              aria-label="Editar perfil"
              className="flex size-10 items-center justify-center rounded-[10px] text-text-secondary hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-primary [&_svg]:size-5"
            >
              <Pencil aria-hidden />
            </Link>
          }
        />
      </div>

      <div className="flex flex-col gap-3 max-lg:px-4 lg:gap-5">
        <section
          className={`flex items-center gap-5 p-6 max-lg:flex-col max-lg:border-0 max-lg:bg-transparent max-lg:p-2 max-lg:text-center ${CARD}`}
        >
          <Avatar person={user} size="lg" />
          <div className="flex min-w-0 flex-col gap-1.5 max-lg:items-center">
            <div className="flex flex-wrap items-center gap-2.5 max-lg:flex-col max-lg:gap-1.5">
              <h1 className="type-large">{user.name}</h1>
              <Tag tone={isDeveloper ? "developer" : "player"}>
                {isDeveloper ? "Desenvolvedor" : "Jogador"}
              </Tag>
            </div>
            <p className="type-meta text-text-secondary">
              {user.email}
              <span className="ml-4 text-text-tertiary max-lg:hidden">
                no Spawn desde {user.memberSince}
              </span>
            </p>
          </div>
          <Link
            href={ROUTES.editProfile}
            className={buttonClasses({
              variant: "outline",
              size: "sm",
              className: "ml-auto shrink-0 max-lg:hidden",
            })}
          >
            <Pencil aria-hidden />
            Editar perfil
          </Link>
        </section>

        <ul aria-label="Seus números" className="grid grid-cols-3 gap-2 lg:grid-cols-4 lg:gap-3">
          {stats.map(({ value, label, desktopOnly }) => (
            <li
              key={label}
              className={`flex flex-col gap-1 p-3 max-lg:items-center max-lg:text-center lg:p-4 ${CARD} ${desktopOnly ? "max-lg:hidden" : ""}`}
            >
              <span className="type-stat">{formatNumber(value)}</span>
              <span className="type-caption text-text-secondary">{label}</span>
            </li>
          ))}
        </ul>

        <div className="grid items-start gap-5 lg:grid-cols-2">
          <nav aria-label="Atalhos do perfil" className={`flex flex-col divide-y divide-border-default p-1.5 ${CARD}`}>
            <LinkRow
              icon={FilePen}
              title="Minhas publicações"
              description={formatCount(user.stats.posts, "publicação", "publicações")}
              href={ROUTES.myPosts}
            />
            <LinkRow
              icon={Users}
              title="Desenvolvedores que você segue"
              description={formatCount(FOLLOWING.length, "desenvolvedor", "desenvolvedores")}
              href={ROUTES.following}
            />
            <LinkRow
              icon={MessageSquare}
              title="Meus comentários"
              description={formatCount(user.stats.comments, "comentário", "comentários")}
              href={ROUTES.myComments}
            />
            {/* No desktop, o Editar perfil fica no cabeçalho. */}
            <div className="lg:hidden">
              <LinkRow
                icon={Pencil}
                title="Editar perfil"
                description="Foto, nome, e-mail e senha"
                href={ROUTES.editProfile}
              />
            </div>
            <form action={logout}>
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center gap-3.5 rounded-xl p-3.5 text-left text-feedback-danger hover:bg-feedback-danger-bg focus-visible:outline-2 focus-visible:outline-brand-primary"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-feedback-danger-bg">
                  <LogOut aria-hidden className="size-4.5" />
                </span>
                <span className="type-label">Sair da conta</span>
              </button>
            </form>
          </nav>

          <section className={`flex flex-col gap-3 p-5 max-lg:hidden ${CARD}`}>
            <h2 className="text-[1.0625rem] leading-6 font-bold">
              Desenvolvedores que você segue
            </h2>
            <ul className="-mx-2 flex flex-col">
              {FOLLOWING.map((developer) => (
                <li key={developer.href}>
                  <Link
                    href={developer.href}
                    className="flex items-center gap-3 rounded-lg p-2 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-primary"
                  >
                    <Avatar person={developer} shape="square" />
                    <span className="type-label flex-1 truncate">{developer.name}</span>
                    <span className="type-caption text-text-tertiary">
                      {formatCount(developer.followers, "seguidor", "seguidores")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={ROUTES.following}
              className="type-meta inline-flex w-fit items-center gap-1 rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              Ver todos
              <ChevronRight aria-hidden className="size-4" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
