import {
  ChevronRight,
  FilePen,
  Gamepad2,
  Globe,
  LogOut,
  MessageSquare,
  MessagesSquare,
  Pencil,
  UserRound,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/app/(auth)/actions";
import { Avatar } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import { LinkRow } from "@/components/ui/cards";
import { Tag } from "@/components/ui/tag";
import { formatCount, formatNumber, formatTimeAgo } from "@/lib/format";
import { CURRENT_USER, FOLLOWING, getMyStudio, MY_FOLLOWERS } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Meu perfil | Spawn Ideias" };

const CARD = "rounded-2xl border border-border-default bg-surface-default";

type Stat = { value: number; label: string; desktopOnly?: boolean };
type Shortcut = { icon: LucideIcon; title: string; description: string; href: string };

export default function ProfilePage() {
  const user = CURRENT_USER;
  // Como desenvolvedor, o perfil também mostra o estúdio: jogos, publicações
  // sobre eles e seguidores.
  const studio = getMyStudio();
  const gamePosts = studio?.games.reduce((sum, game) => sum + game.posts, 0) ?? 0;

  // No celular cabem só três números; o quarto já aparece na lista abaixo.
  const stats: Stat[] = studio
    ? [
        { value: studio.developer.followers, label: "seguidores" },
        { value: studio.games.length, label: "jogos cadastrados" },
        { value: gamePosts, label: "publicações sobre seus jogos" },
        { value: user.stats.posts, label: "publicações suas", desktopOnly: true },
      ]
    : [
        { value: user.stats.posts, label: "publicações" },
        { value: user.stats.likes, label: "curtidas recebidas" },
        { value: user.stats.comments, label: "comentários" },
        { value: FOLLOWING.length, label: "desenvolvedores seguidos", desktopOnly: true },
      ];

  const studioShortcuts: Shortcut[] = studio
    ? [
        {
          icon: Gamepad2,
          title: "Meus jogos",
          description: formatCount(studio.games.length, "jogo cadastrado", "jogos cadastrados"),
          href: ROUTES.myGames,
        },
        {
          icon: MessagesSquare,
          title: "Publicações sobre seus jogos",
          description: formatCount(gamePosts, "publicação", "publicações"),
          href: ROUTES.gamePosts,
        },
        {
          icon: UserRound,
          title: "Seguidores",
          description: formatCount(studio.developer.followers, "pessoa", "pessoas"),
          href: ROUTES.followers,
        },
      ]
    : [];

  const shortcuts: Shortcut[] = [
    ...studioShortcuts,
    {
      icon: FilePen,
      title: "Minhas publicações",
      description: formatCount(user.stats.posts, "publicação", "publicações"),
      href: ROUTES.myPosts,
    },
    {
      icon: Users,
      title: "Desenvolvedores que você segue",
      description: formatCount(FOLLOWING.length, "desenvolvedor", "desenvolvedores"),
      href: ROUTES.following,
    },
    {
      icon: MessageSquare,
      title: "Meus comentários",
      description: formatCount(user.stats.comments, "comentário", "comentários"),
      href: ROUTES.myComments,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 max-lg:px-4 max-lg:pt-3 lg:gap-5 lg:p-6">
      <section
        className={`flex items-center gap-5 p-6 max-lg:flex-col max-lg:border-0 max-lg:bg-transparent max-lg:p-2 max-lg:text-center ${CARD}`}
      >
        <Avatar person={user} size="lg" shape={studio ? "square" : "circle"} />
        <div className="flex min-w-0 flex-col gap-1.5 max-lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5 max-lg:flex-col max-lg:gap-1.5">
            <h1 className="type-large">{user.name}</h1>
            <Tag tone={studio ? "developer" : "player"}>
              {studio ? "Desenvolvedor" : "Jogador"}
            </Tag>
          </div>
          {user.bio && <p className="text-text-secondary">{user.bio}</p>}
          {user.site && (
            <a
              href={`https://${user.site}`}
              target="_blank"
              rel="noopener noreferrer"
              className="type-meta inline-flex w-fit items-center gap-1.5 rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              <Globe aria-hidden className="size-3.5" />
              {user.site}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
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
          {shortcuts.map((shortcut) => (
            <LinkRow key={shortcut.href} {...shortcut} />
          ))}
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

        <div className="flex flex-col gap-5 max-lg:hidden">
          {studio && (
            <SideCard title="Seguidores recentes" seeAllHref={ROUTES.followers}>
              {MY_FOLLOWERS.slice(0, 3).map((follower) => (
                <li key={follower.name} className="flex items-center gap-3 p-2">
                  <Avatar person={follower} />
                  <span className="type-label flex-1 truncate">{follower.name}</span>
                  <span className="type-caption text-text-tertiary">
                    {formatTimeAgo(follower.followedDaysAgo * 24 * 60)}
                  </span>
                </li>
              ))}
            </SideCard>
          )}
          <SideCard title="Desenvolvedores que você segue" seeAllHref={ROUTES.following}>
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
          </SideCard>
        </div>
      </div>
    </div>
  );
}

function SideCard({
  title,
  seeAllHref,
  children,
}: {
  title: string;
  seeAllHref: string;
  children: ReactNode;
}) {
  return (
    <section className={`flex flex-col gap-3 p-5 ${CARD}`}>
      <h2 className="text-[1.0625rem] leading-6 font-bold">{title}</h2>
      <ul className="-mx-2 flex flex-col">{children}</ul>
      <Link
        href={seeAllHref}
        className="type-meta inline-flex w-fit items-center gap-1 rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
      >
        Ver todos
        <ChevronRight aria-hidden className="size-4" />
      </Link>
    </section>
  );
}
