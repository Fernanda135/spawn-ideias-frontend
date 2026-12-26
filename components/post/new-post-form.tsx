"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { startTransition, useActionState, useRef, useState } from "react";
import type { FormEvent } from "react";
import { createPost } from "@/app/(app)/new-post/actions";
import type { NewPostState } from "@/app/(app)/new-post/actions";
import { useFocusFirstError } from "@/components/auth/use-focus-first-error";
import { GameCover } from "@/components/game/game-cover";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { TextAreaField } from "@/components/ui/text-field";
import { formatGameByline } from "@/lib/format";
import { TITLE_MAX_LENGTH } from "@/lib/posts";
import { ROUTES } from "@/lib/routes";
import { GENRES } from "@/lib/types";
import type { Category, Game } from "@/lib/types";
import { CategoryPicker } from "./category-picker";
import { ChooseGameModal } from "./choose-game-modal";
import { ExternalGameModal } from "./external-game-modal";
import type { PickedGame } from "./external-game-modal";

const INITIAL_STATE: NewPostState = { errors: {} };

type ErrorField = keyof NewPostState["errors"];

const GENRE_OPTIONS = GENRES.map((genre) => ({ value: genre, label: genre }));

const BODY_PLACEHOLDERS: Record<Category, string> = {
  update: "Descreva a situação no jogo e o que você gostaria que mudasse.",
  complaint: "Conte o que aconteceu e como chegar no problema.",
  idea: "Conte como seria o jogo: o que se faz, onde se passa, o que o torna diferente.",
};

export function NewPostForm({ games: initialGames }: { games: Game[] }) {
  const [state, formAction, isPending] = useActionState(
    createPost,
    INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [category, setCategory] = useState<Category>("update");
  const [games, setGames] = useState<PickedGame[]>(initialGames);
  const [game, setGame] = useState<PickedGame | null>(null);
  const [genre, setGenre] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [modal, setModal] = useState<"choose" | "external" | null>(null);
  // Nome buscado no modal de escolha, para já vir no de jogo externo.
  const [externalDraft, setExternalDraft] = useState("");
  const needsGame = category !== "idea";

  // O erro de um campo some quando ele é alterado, até o próximo envio.
  const [fixed, setFixed] = useState<ErrorField[]>([]);
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    setFixed([]);
  }
  const errors = Object.fromEntries(
    Object.entries(state.errors).filter(
      ([field]) => !fixed.includes(field as ErrorField),
    ),
  ) as NewPostState["errors"];
  function markFixed(field: ErrorField) {
    if (!fixed.includes(field)) setFixed([...fixed, field]);
  }

  useFocusFirstError(formRef, state);

  // Envio manual, sem o reset automático do <form action>, para manter o que
  // foi preenchido e anexar a capa do jogo externo, que está fora do form.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (needsGame && game?.coverFile) {
      formData.set("externalGameCover", game.coverFile);
    }
    startTransition(() => formAction(formData));
  }

  function addExternalGame(newGame: PickedGame) {
    setGames([...games, newGame]);
    setGame(newGame);
    markFixed("game");
    setModal(null);
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5"
      >
        <div>
          <h1 className="type-large">Nova publicação</h1>
          <p className="mt-1 text-text-secondary">
            Os desenvolvedores do jogo leem e comentam as publicações.
          </p>
        </div>

        {Object.values(errors).some(Boolean) && (
          <Alert tone="danger">Preencha os campos obrigatórios para publicar.</Alert>
        )}

        <CategoryPicker
          name="category"
          defaultValue="update"
          onChange={setCategory}
        />

        {needsGame ? (
          <div className="flex flex-col gap-2.5">
            <Field
              label="Jogo"
              note={game ? formatGameByline(game) : undefined}
              error={errors.game}
            >
              {({ className, ...control }) => (
                <button
                  {...control}
                  type="button"
                  onClick={() => setModal("choose")}
                  className={`${className} flex cursor-pointer items-center gap-3 text-left ${game ? "py-1.5 pl-1.5" : ""}`}
                >
                  {game ? (
                    <>
                      <GameCover
                        src={game.coverUrl}
                        sizes="36px"
                        className="size-9 rounded-md"
                      />
                      <span className="type-label flex-1 truncate">
                        {game.name}
                      </span>
                      <span className="type-meta text-brand-link">Trocar</span>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 text-text-tertiary">
                        Escolher jogo
                      </span>
                      <ChevronDown
                        aria-hidden
                        className="size-4.5 text-text-secondary"
                      />
                    </>
                  )}
                </button>
              )}
            </Field>
            <p className="type-meta text-text-secondary">
              O jogo não está na lista?{" "}
              <button
                type="button"
                onClick={() => {
                  setExternalDraft("");
                  setModal("external");
                }}
                className="cursor-pointer rounded-sm text-brand-link hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
              >
                Adicionar jogo externo
              </button>
            </p>
            {game && !game.isNew && (
              <input type="hidden" name="gameId" value={game.id} />
            )}
            {game?.isNew && (
              <>
                <input type="hidden" name="externalGameName" value={game.name} />
                <input type="hidden" name="externalGameGenre" value={game.genre} />
                <input type="hidden" name="externalGameLink" value={game.link ?? ""} />
              </>
            )}
          </div>
        ) : (
          <SelectField
            name="genre"
            label="Gênero"
            note="Do jogo que você imagina"
            placeholder="Escolha o gênero"
            options={GENRE_OPTIONS}
            value={genre}
            onChange={(event) => {
              setGenre(event.target.value);
              markFixed("genre");
            }}
            error={errors.genre}
          />
        )}

        <Field label="Título" error={errors.title}>
          {({ className, ...control }) => (
            <div className="relative">
              <input
                {...control}
                name="title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  markFixed("title");
                }}
                maxLength={TITLE_MAX_LENGTH}
                placeholder="Resuma em uma frase"
                className={`${className} pr-18`}
              />
              <span
                aria-hidden
                className="type-caption pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-text-tertiary"
              >
                {title.length}/{TITLE_MAX_LENGTH}
              </span>
            </div>
          )}
        </Field>

        <TextAreaField
          name="body"
          label="Conteúdo"
          value={body}
          onChange={(event) => {
            setBody(event.target.value);
            markFixed("body");
          }}
          placeholder={BODY_PLACEHOLDERS[category]}
          error={errors.body}
        />

        <div className="flex justify-end gap-2">
          <Link href={ROUTES.home} className={buttonClasses({ variant: "ghost" })}>
            Cancelar
          </Link>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Publicando..." : "Publicar"}
          </Button>
        </div>
      </form>

      {modal === "choose" && (
        <ChooseGameModal
          games={games}
          selectedId={game?.id}
          onSelect={(chosen) => {
            setGame(chosen);
            markFixed("game");
            setModal(null);
          }}
          onAddExternal={(query) => {
            setExternalDraft(query);
            setModal("external");
          }}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "external" && (
        <ExternalGameModal
          initialName={externalDraft}
          genres={GENRE_OPTIONS}
          onAdd={addExternalGame}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
