"use client";

import { CheckCheck, MessageSquarePlus, Search, SearchX } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { FilterSelect } from "@/components/ui/filter-select";
import { Tabs } from "@/components/ui/tabs";
import type { FeedPost } from "@/lib/mock-data";
import { postHref } from "@/lib/routes";
import { PostCard } from "./post-card";

type PostsTab = "awaiting" | "all" | "update" | "complaint";
type PostsOrder = "recent" | "liked";

const TABS: { value: PostsTab; label: string; shortLabel?: string }[] = [
  { value: "all", label: "Todas" },
  { value: "update", label: "Sugestões de atualização", shortLabel: "Sugestões" },
  { value: "complaint", label: "Reclamações" },
];

const AWAITING_TAB = { value: "awaiting" as const, label: "Sem resposta" };

/** Para comparar sem diferença de maiúsculas e acentos. */
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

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
  /** Com ele, a seção tem um campo de busca (título e texto). */
  searchPlaceholder?: string;
  /** Com mais de um jogo, a seção tem o filtro "Todos os jogos". */
  games?: { id: string; name: string }[];
  /** Em Meus jogos: abre na aba "Sem resposta", com as publicações que o
   * desenvolvedor ainda não comentou. */
  awaitingTab?: boolean;
};

/** Publicações sobre um jogo ou sobre os jogos de um desenvolvedor. */
export function PostsSection({
  posts,
  newPostHref,
  heading,
  showGame = true,
  defaultOrder = "recent",
  searchPlaceholder,
  games = [],
  awaitingTab = false,
}: PostsSectionProps) {
  const tabs = awaitingTab ? [AWAITING_TAB, ...TABS] : TABS;
  const [tab, setTab] = useState<PostsTab>(awaitingTab ? "awaiting" : "all");
  const [order, setOrder] = useState<PostsOrder>(defaultOrder);
  const [query, setQuery] = useState("");
  const [gameId, setGameId] = useState("");
  const search = normalize(query.trim());

  const visible = posts
    .filter((post) =>
      tab === "awaiting" ? post.awaitingReply : tab === "all" || post.category === tab,
    )
    .filter((post) => !gameId || post.game?.id === gameId)
    .filter((post) => !search || normalize(`${post.title} ${post.body}`).includes(search));
  if (order === "liked") visible.sort((a, b) => b.likes - a.likes);

  return (
    <section
      aria-label={heading ? undefined : "Publicações"}
      aria-labelledby={heading ? "posts-heading" : undefined}
      className="flex flex-col lg:gap-4"
    >
      {/* Celular: a busca em cima e, embaixo, abas e ordenação. Desktop: tudo
          numa linha, com a busca e a ordenação à direita. */}
      <div className="flex flex-wrap items-center gap-3 border-b border-border-default bg-surface-default px-4 pt-3 pb-3 lg:border-0 lg:bg-transparent lg:p-0">
        {heading ? (
          <h2 id="posts-heading" className="type-medium mr-auto">
            {heading}
          </h2>
        ) : (
          <Tabs
            label="Filtrar publicações"
            items={tabs}
            value={tab}
            onChange={setTab}
            className="mr-auto max-lg:gap-5"
          />
        )}
        {searchPlaceholder && (
          <label className="relative order-first w-full lg:order-none lg:w-64">
            <span className="sr-only">{searchPlaceholder}</span>
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-tertiary"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              className="type-meta h-9 w-full rounded-[10px] border border-border-strong bg-surface-default pr-3 pl-9 placeholder:text-text-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary max-sm:text-base lg:h-8.5"
            />
          </label>
        )}
        {games.length > 1 && (
          <FilterSelect
            label="Todos os jogos"
            options={games.map((game) => ({ value: game.id, label: game.name }))}
            value={gameId}
            onChange={setGameId}
            className="w-fit shrink-0"
          />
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
          {tab === "awaiting" && !search ? (
            <EmptyState
              icon={CheckCheck}
              title="Tudo respondido"
              description="Você já comentou em todas as publicações deste jogo."
            />
          ) : search ? (
            <EmptyState
              icon={SearchX}
              title="Nenhuma publicação encontrada"
              description={`Nada com “${query.trim()}”${tab === "all" ? "" : " nesta aba"}.`}
              action={
                <Button variant="soft" onClick={() => setQuery("")}>
                  Limpar busca
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={MessageSquarePlus}
              title="Nenhuma publicação por aqui"
              description={
                tab === "all"
                  ? "Ninguém publicou sobre isso ainda. Que tal ser o primeiro?"
                  : "Ainda não há publicações deste tipo por aqui."
              }
              action={
                <Link href={newPostHref} className={buttonClasses({ variant: "soft" })}>
                  Nova publicação
                </Link>
              }
            />
          )}
        </div>
      )}
    </section>
  );
}
