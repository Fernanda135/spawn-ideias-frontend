"use client";

import { SearchX } from "lucide-react";
import { useState } from "react";
import { PostCard } from "@/components/post/post-card";
import { BackToTopButton } from "@/components/ui/back-to-top-button";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { FilterSelect } from "@/components/ui/filter-select";
import { Tabs } from "@/components/ui/tabs";
import type { FeedPost } from "@/lib/mock-data";
import { postHref } from "@/lib/routes";
import { CATEGORY_LABELS } from "@/lib/types";

type FeedTab = "recent" | "popular" | "following";

const TABS: { value: FeedTab; label: string }[] = [
  { value: "recent", label: "Recentes" },
  { value: "popular", label: "Populares" },
  { value: "following", label: "Seguindo" },
];

const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(
  ([value, label]) => ({ value, label }),
);

// Quantas publicações aparecem de cada vez.
const PAGE_SIZE = 10;

const genreOf = (post: FeedPost) => post.game?.genre ?? post.suggestedGenre;

function toOptions(values: (string | undefined)[]) {
  return [...new Set(values.filter((value) => value !== undefined))]
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .map((value) => ({ value, label: value }));
}

type FeedProps = {
  posts: FeedPost[];
  followedDevelopers: string[];
};

export function Feed({ posts, followedDevelopers }: FeedProps) {
  const [tab, setTab] = useState<FeedTab>("recent");
  const [category, setCategory] = useState("");
  const [genre, setGenre] = useState("");
  const [game, setGame] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  // Primeira publicação de um lote carregado, que recebe o foco.
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  const genreOptions = toOptions(posts.map(genreOf));
  const gameOptions = toOptions(posts.map((post) => post.game?.name));
  const hasFilters = Boolean(category || genre || game);

  const matching = posts.filter(
    (post) =>
      (tab !== "following" ||
        followedDevelopers.includes(post.game?.developer ?? "")) &&
      (!category || post.category === category) &&
      (!genre || genreOf(post) === genre) &&
      (!game || post.game?.name === game),
  );
  if (tab === "popular") matching.sort((a, b) => b.likes - a.likes);
  const visible = matching.slice(0, limit);
  const remaining = matching.length - visible.length;

  // Trocar de aba ou de filtro volta para o primeiro lote.
  function resetPage() {
    setLimit(PAGE_SIZE);
    setFocusIndex(null);
  }

  function withReset<T>(set: (value: T) => void) {
    return (value: T) => {
      set(value);
      resetPage();
    };
  }

  function loadMore() {
    setFocusIndex(limit);
    setLimit(limit + PAGE_SIZE);
  }

  function clearFilters() {
    setCategory("");
    setGenre("");
    setGame("");
    resetPage();
  }

  return (
    <section aria-label="Publicações" className="flex flex-col lg:gap-4">
      <div className="flex flex-col gap-3 border-b border-border-default bg-surface-default px-4 pt-2 pb-3 lg:flex-row lg:items-center lg:justify-between lg:bg-transparent lg:px-0 lg:py-0">
        <Tabs label="Ordenar publicações" items={TABS} value={tab} onChange={withReset(setTab)} />
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Categoria"
            options={CATEGORY_OPTIONS}
            value={category}
            onChange={withReset(setCategory)}
          />
          <FilterSelect
            label="Gênero"
            options={genreOptions}
            value={genre}
            onChange={withReset(setGenre)}
          />
          <FilterSelect
            label="Jogo"
            options={gameOptions}
            value={game}
            onChange={withReset(setGame)}
          />
        </div>
      </div>

      {visible.length > 0 ? (
        <>
          <ul className="flex flex-col gap-2 py-2 lg:gap-0 lg:divide-y lg:divide-border-default lg:overflow-hidden lg:rounded-2xl lg:border lg:border-border-default lg:py-0">
            {visible.map((post, index) => {
              const receivesFocus = index === focusIndex;
              return (
                <li
                  key={post.id}
                  // O botão pode sumir no último lote; o foco vai para a
                  // primeira publicação nova para quem usa teclado.
                  ref={receivesFocus ? (item) => item?.focus() : undefined}
                  tabIndex={receivesFocus ? -1 : undefined}
                  className="outline-none"
                >
                  <PostCard post={post} href={postHref(post.id)} />
                </li>
              );
            })}
          </ul>
          {remaining > 0 && (
            <div className="flex justify-center px-4 pb-4 lg:p-0">
              <Button variant="outline" onClick={loadMore}>
                Carregar mais
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="max-lg:p-4">
          <EmptyState
            icon={SearchX}
            title="Nenhuma publicação por aqui"
            description={
              hasFilters
                ? "Nenhuma publicação combina com esses filtros."
                : "Siga desenvolvedores para ver aqui as publicações sobre os jogos deles."
            }
            action={
              hasFilters && (
                <Button variant="soft" onClick={clearFilters}>
                  Limpar filtros
                </Button>
              )
            }
          />
        </div>
      )}
      <BackToTopButton />
    </section>
  );
}
