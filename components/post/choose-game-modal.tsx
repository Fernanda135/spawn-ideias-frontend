"use client";

import { Check, Plus, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GameCover } from "@/components/game/game-cover";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { formatGameByline } from "@/lib/format";
import type { PickedGame } from "./external-game-modal";

// Busca sem diferenciar maiúsculas nem acentos: "forja" acha "Pequena Forja".
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

type ChooseGameModalProps = {
  games: PickedGame[];
  selectedId?: string;
  onSelect: (game: PickedGame) => void;
  /** Recebe o que foi buscado, para já preencher o nome do jogo externo. */
  onAddExternal: (query: string) => void;
  onClose: () => void;
};

export function ChooseGameModal({
  games,
  selectedId,
  onSelect,
  onAddExternal,
  onClose,
}: ChooseGameModalProps) {
  const [query, setQuery] = useState("");
  const [choiceId, setChoiceId] = useState(selectedId);
  const searchRef = useRef<HTMLInputElement>(null);
  const choice = games.find((game) => game.id === choiceId);
  const matches = games.filter((game) =>
    normalize(game.name).includes(normalize(query.trim())),
  );

  // Roda depois do showModal do diálogo, que põe o foco no botão de fechar.
  useEffect(() => searchRef.current?.focus(), []);

  return (
    <Modal open onClose={onClose} title="Escolher jogo">
      <div className="flex flex-col gap-4 text-text-primary">
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary"
          />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Buscar jogo por nome"
            placeholder="Buscar por nome"
            className="h-10 w-full rounded-[10px] bg-surface-subtle pr-3 pl-9.5 placeholder:text-text-tertiary focus-visible:outline-2 focus-visible:outline-brand-primary max-sm:text-base"
          />
        </div>

        {matches.length > 0 ? (
          <fieldset>
            <legend className="sr-only">Jogos cadastrados</legend>
            <ul className="-mx-1 flex max-h-72 flex-col gap-1 overflow-y-auto px-1 py-1">
              {matches.map((game) => {
                const checked = game.id === choiceId;
                return (
                  <li key={game.id}>
                    <label
                      onDoubleClick={() => onSelect(game)}
                      className="flex cursor-pointer items-center gap-3 rounded-[10px] p-1.5 hover:bg-surface-subtle has-checked:bg-brand-soft has-focus-visible:outline-2 has-focus-visible:outline-brand-primary"
                    >
                      <input
                        type="radio"
                        name="game-choice"
                        checked={checked}
                        onChange={() => setChoiceId(game.id)}
                        className="sr-only"
                      />
                      <GameCover
                        src={game.coverUrl}
                        sizes="36px"
                        className="size-9 rounded-md"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="type-label block truncate">
                          {game.name}
                        </span>
                        <span className="type-caption block truncate text-text-tertiary">
                          {formatGameByline(game)}
                        </span>
                      </span>
                      {checked && (
                        <Check aria-hidden className="mr-1.5 size-4.5 text-brand-link" />
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ) : (
          <p className="type-meta py-6 text-center text-text-secondary">
            Nenhum jogo cadastrado com esse nome. Se ele ainda não está na
            plataforma, adicione como jogo externo.
          </p>
        )}

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onAddExternal(query.trim())}
            className="type-meta inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
          >
            <Plus aria-hidden className="size-4" />
            Adicionar jogo externo
          </button>
          <Button
            disabled={!choice}
            onClick={() => choice && onSelect(choice)}
          >
            Selecionar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
