"use server";

import { redirect } from "next/navigation";
import { flashToast } from "@/lib/flash-toast";
import { validateGameCover } from "@/lib/games";
import { myGameHref, ROUTES } from "@/lib/routes";
import { GENRES } from "@/lib/types";

export type GameFormState = {
  errors: {
    name?: string;
    genre?: string;
    description?: string;
    link?: string;
    cover?: string;
  };
};

function readField(formData: FormData, field: string) {
  return String(formData.get(field) ?? "").trim();
}

function validateGame(formData: FormData): GameFormState["errors"] {
  const link = readField(formData, "link");
  return {
    name: readField(formData, "name") ? undefined : "Informe o nome do jogo",
    genre: GENRES.includes(readField(formData, "genre")) ? undefined : "Escolha o gênero",
    description: readField(formData, "description")
      ? undefined
      : "Conte em poucas palavras como é o jogo",
    // Opcional; quando preenchido, precisa parecer um endereço.
    link:
      link && (/\s/.test(link) || !link.includes("."))
        ? "Digite um endereço válido, como meujogo.com.br"
        : undefined,
    cover: validateGameCover(formData.get("cover")),
  };
}

const hasErrors = (errors: GameFormState["errors"]) =>
  Object.values(errors).some(Boolean);

// Ainda não há backend: nada é gravado. Com a API pronta, crie ou atualize o
// jogo (com a capa nova, ou removeCover) antes do redirect.
export async function createGame(
  _state: GameFormState,
  formData: FormData,
): Promise<GameFormState> {
  const errors = validateGame(formData);
  if (hasErrors(errors)) return { errors };
  await flashToast("gameCreated");
  redirect(ROUTES.myGames);
}

export async function updateGame(
  _state: GameFormState,
  formData: FormData,
): Promise<GameFormState> {
  const errors = validateGame(formData);
  if (hasErrors(errors)) return { errors };
  await flashToast("gameUpdated");
  redirect(myGameHref(readField(formData, "gameId")));
}
