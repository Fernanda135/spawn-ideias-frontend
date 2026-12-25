import type { Metadata } from "next";
import Link from "next/link";
import { Feed } from "@/components/home/feed";
import { HomeAside } from "@/components/home/home-aside";
import { Avatar } from "@/components/ui/avatar";
import { CURRENT_USER, FEED_POSTS, FOLLOWING } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Início | Spawn Ideias" };

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl items-start gap-8 lg:p-6">
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <h1 className="sr-only">Início</h1>
        <Link
          href={ROUTES.newPost}
          className="flex items-center gap-3 rounded-2xl border border-border-default bg-surface-default p-3 hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary max-lg:hidden"
        >
          <Avatar person={CURRENT_USER} />
          <span className="flex min-h-9.5 flex-1 items-center rounded-[10px] bg-surface-subtle px-3.5 text-text-tertiary">
            Tem uma ideia, sugestão ou reclamação sobre um jogo?
          </span>
        </Link>
        <Feed
          posts={FEED_POSTS}
          followedDevelopers={FOLLOWING.map((developer) => developer.name)}
        />
      </div>
      <HomeAside />
    </div>
  );
}
