import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { formatCount } from "@/lib/format";
import { SUGGESTED_DEVELOPERS, TOP_GAMES } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";
import { FollowButton } from "./follow-button";

const HEADING = "text-[1.0625rem] leading-6 font-bold";

export function HomeAside() {
  return (
    <aside className="flex w-72 shrink-0 flex-col gap-8 max-xl:hidden">
      <section>
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h2 className={HEADING}>Jogos mais comentados</h2>
          <Link
            href={ROUTES.games}
            className="type-meta shrink-0 rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
          >
            Ver jogos
          </Link>
        </div>
        <ul className="-mx-1.5 flex flex-col gap-1">
          {TOP_GAMES.map((game) => (
            <li key={game.slug}>
              <Link
                href={`${ROUTES.games}/${game.slug}`}
                className="group flex items-center gap-3 rounded-lg p-1.5 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-primary"
              >
                <Image
                  src={game.coverUrl}
                  alt=""
                  width={32}
                  height={40}
                  className="h-10 w-8 shrink-0 rounded-md object-cover"
                />
                <span className="min-w-0">
                  <span className="type-label block truncate group-hover:underline">
                    {game.name}
                  </span>
                  <span className="type-caption block truncate text-text-tertiary">
                    {game.genre},{" "}
                    {formatCount(game.posts, "publicação", "publicações")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={`${HEADING} mb-3`}>Desenvolvedores para seguir</h2>
        <ul className="flex flex-col gap-3">
          {SUGGESTED_DEVELOPERS.map(({ developer, followers }) => (
            <li key={developer.name} className="flex items-center gap-3">
              <Avatar person={developer} shape="square" />
              <span className="min-w-0 flex-1">
                <span className="type-label block truncate">
                  {developer.name}
                </span>
                <span className="type-caption block text-text-tertiary">
                  {formatCount(followers, "seguidor", "seguidores")}
                </span>
              </span>
              <FollowButton name={developer.name} />
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
