"use client";

import { MessageSquarePlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { FilterSelect } from "@/components/ui/filter-select";
import { Tabs } from "@/components/ui/tabs";
import type { FeedPost } from "@/lib/mock-data";
import { postHref } from "@/lib/routes";
import { PostCard } from "./post-card";

type PostsTab = "all" | "update" | "complaint";
type PostsOrder = "recent" | "liked";

const TABS: { value: PostsTab; label: string; shortLabel?: string }[] = [
  { value: "all", label: "Todas" },
  { value: "update", label: "Sugestões de atualização", shortLabel: "Sugestões" },
  { value: "complaint", label: "Reclamações" },
];

const ORDER_OPTIONS = [
  { value: "recent", label: "Recentes" },
  { value: "liked", label: "Mais curtidas" },
];

type PostsSectionProps = {
  /** Das mais recentes para as mais antigas. */
  posts: FeedPost[];
  newPostHref: string;
  /** Com título, a seção não tem abas (página do desenvolvedor); sem ele,
   * tem as abas por categoria (página do jogo). */
  heading?: string;
  /** false na página do jogo, onde o jogo já está no topo. */
  showGame?: boolean;
  defaultOrder?: PostsOrder;
};

/** Publicações sobre um jogo ou sobre os jogos de um desenvolvedor. */
export function PostsSection({
  posts,
  newPostHref,
  heading,
  showGame = true,
  defaultOrder = "recent",
}: PostsSectionProps) {
  const [tab, setTab] = useState<PostsTab>("all");
  const [order, setOrder] = useState<PostsOrder>(defaultOrder);

  const visible = posts.filter((post) => tab === "all" || post.category === tab);
  if (order === "liked") visible.sort((a, b) => b.likes - a.likes);

  return (
    <section
      aria-label={heading ? undefined : "Publicações sobre o jogo"}
      aria-labelledby={heading ? "posts-heading" : undefined}
      className="flex flex-col lg:gap-4"
    >
      <div className="flex flex-col gap-3 border-b border-border-default bg-surface-default px-4 pt-2 pb-3 sm:flex-row sm:items-center sm:justify-between lg:border-0 lg:bg-transparent lg:p-0">
        {heading ? (
          <h2 id="posts-heading" className="type-medium">
            {heading}
          </h2>
        ) : (
          <Tabs label="Filtrar publicações" items={TABS} value={tab} onChange={setTab} />
        )}
        <FilterSelect
          label="Ordenar publicações"
          options={ORDER_OPTIONS}
          value={order}
          onChange={(value) => setOrder(value as PostsOrder)}
          required
          className="w-fit shrink-0"
        />
      </div>

      {visible.length > 0 ? (
        <ul className="flex flex-col gap-2 py-2 lg:gap-0 lg:divide-y lg:divide-border-default lg:overflow-hidden lg:rounded-2xl lg:border lg:border-border-default lg:py-0">
          {visible.map((post) => (
            <li key={post.id}>
              <PostCard post={post} href={postHref(post.id)} showGame={showGame} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="max-lg:p-4">
          <EmptyState
            icon={MessageSquarePlus}
            title="Nenhuma publicação por aqui"
            description={
              tab === "all"
                ? "Ninguém publicou sobre isso ainda. Que tal ser o primeiro?"
                : "Ainda não há publicações deste tipo sobre o jogo."
            }
            action={
              <Link href={newPostHref} className={buttonClasses({ variant: "soft" })}>
                Nova publicação
              </Link>
            }
          />
        </div>
      )}
    </section>
  );
}
