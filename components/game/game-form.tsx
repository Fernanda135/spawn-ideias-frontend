"use client";

import { Link2 } from "lucide-react";
import { startTransition, useActionState, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { GameFormState } from "@/app/(app)/my-games/actions";
import { useFocusFirstError } from "@/components/auth/use-focus-first-error";
import { BackLink } from "@/components/layout/back-link";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { TextAreaField, TextField } from "@/components/ui/text-field";
import { ROUTES } from "@/lib/routes";
import { GENRES } from "@/lib/types";
import { GameCard } from "./game-card";
import { GameCoverField } from "./game-cover-field";

const INITIAL_STATE: GameFormState = { errors: {} };

type ErrorField = keyof GameFormState["errors"];

const GENRE_OPTIONS = GENRES.map((genre) => ({ value: genre, label: genre }));

export type GameFormValues = {
  name: string;
  genre: string;
  description: string;
  /** Sem "https://". */
  link: string;
  coverUrl?: string;
  coverFileName?: string;
};

type GameFormProps = {
  heading: string;
  submitLabel: string;
  /** Rótulo do botão no celular, onde o espaço é menor. */
  shortSubmitLabel?: string;
  pendingLabel: string;
  action: (state: GameFormState, formData: FormData) => Promise<GameFormState>;
  /** Nome do estúdio, para a prévia. */
  developer: string;
  /** Na edição: o jogo, o que ele já tem preenchido e as publicações. */
  gameId?: string;
  initialValues?: GameFormValues;
  posts?: number;
};

/** Formulário de cadastrar e de editar jogo, com a prévia do card ao lado. */
export function GameForm({
  heading,
  submitLabel,
  shortSubmitLabel = submitLabel,
  pendingLabel,
  action,
  developer,
  gameId,
  initialValues,
  posts = 0,
}: GameFormProps) {
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState(initialValues?.name ?? "");
  const [genre, setGenre] = useState(initialValues?.genre ?? "");
  const [coverUrl, setCoverUrl] = useState(initialValues?.coverUrl);

  // O erro de um campo some quando ele é alterado, até o próximo envio.
  const [fixed, setFixed] = useState<ErrorField[]>([]);
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    setFixed([]);
  }
  const errors = Object.fromEntries(
    Object.entries(state.errors).filter(([field]) => !fixed.includes(field as ErrorField)),
  ) as GameFormState["errors"];
  function markFixed(field: ErrorField) {
    if (!fixed.includes(field)) setFixed([...fixed, field]);
  }

  useFocusFirstError(formRef, state);

  // Envio manual, sem o reset automático do <form action>: num erro, o que
  // foi preenchido e a capa escolhida continuam como estavam.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <div className="flex items-start gap-6">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="flex min-w-0 flex-1 flex-col gap-5 bg-surface-default p-4 sm:p-6 lg:rounded-2xl lg:border lg:border-border-default lg:p-8"
      >
        {/* No celular, o nome da tela já está na barra do topo. */}
        <h1 className="type-large max-lg:sr-only">{heading}</h1>

        {Object.values(errors).some(Boolean) && (
          <Alert tone="danger">Confira os campos destacados.</Alert>
        )}

        {gameId && <input type="hidden" name="gameId" value={gameId} />}

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            name="name"
            label="Nome"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              markFixed("name");
            }}
            error={errors.name}
          />
          <SelectField
            name="genre"
            label="Gênero"
            placeholder="Escolha o gênero"
            options={GENRE_OPTIONS}
            value={genre}
            onChange={(event) => {
              setGenre(event.target.value);
              markFixed("genre");
            }}
            error={errors.genre}
          />
        </div>

        <TextAreaField
          name="description"
          label="Descrição"
          defaultValue={initialValues?.description}
          onChange={() => markFixed("description")}
          placeholder="Em uma ou duas frases, como é o jogo"
          error={errors.description}
        />

        <Field label="Link do jogo" note="Loja, site ou página de download" error={errors.link}>
          {({ className, ...control }) => (
            <div className="relative">
              <Link2
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-text-tertiary"
              />
              <input
                {...control}
                name="link"
                inputMode="url"
                autoComplete="url"
                defaultValue={initialValues?.link}
                onChange={() => markFixed("link")}
                placeholder="meujogo.com.br"
                className={`${className} pl-10`}
              />
            </div>
          )}
        </Field>

        <GameCoverField
          initialUrl={initialValues?.coverUrl}
          initialFileName={initialValues?.coverFileName}
          error={errors.cover}
          onChange={(url) => {
            setCoverUrl(url);
            markFixed("cover");
          }}
        />

        <div className="flex justify-end gap-2">
          <BackLink fallbackHref={ROUTES.myGames} className={buttonClasses({ variant: "ghost" })}>
            Cancelar
          </BackLink>
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              pendingLabel
            ) : (
              <>
                <span className="sm:hidden">{shortSubmitLabel}</span>
                <span className="max-sm:hidden">{submitLabel}</span>
              </>
            )}
          </Button>
        </div>
      </form>

      <aside aria-label="Prévia na lista de jogos" className="w-72 shrink-0 max-lg:hidden">
        <p className="type-caption mb-2.5 text-text-tertiary">Prévia na lista de jogos</p>
        <GameCard
          game={{ id: gameId ?? "novo", name: name.trim() || "Nome do jogo", genre, developer, coverUrl }}
          posts={posts}
          sizes="288px"
        />
      </aside>
    </div>
  );
}
