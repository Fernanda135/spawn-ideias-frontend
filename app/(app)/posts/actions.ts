"use server";

import { redirect } from "next/navigation";
import { flashToast } from "@/lib/flash-toast";
import { TITLE_MAX_LENGTH } from "@/lib/posts";
import { ROUTES } from "@/lib/routes";
import { GENRES } from "@/lib/types";

export type PostFormState = {
  errors: {
    game?: string;
    genre?: string;
    title?: string;
    body?: string;
  };
};

const COVER_TYPES = ["image/png", "image/jpeg"];
const MAX_COVER_BYTES = 2 * 1024 * 1024;

function readField(formData: FormData, field: string) {
  return String(formData.get(field) ?? "").trim();
}

function validateCover(cover: FormDataEntryValue | null) {
  if (!(cover instanceof File) || cover.size === 0) return;
  if (!COVER_TYPES.includes(cover.type) || cover.size > MAX_COVER_BYTES) {
    return "A capa do jogo precisa ser PNG ou JPG de até 2 MB.";
  }
}

function validatePost(formData: FormData): PostFormState["errors"] {
  const isIdea = readField(formData, "category") === "idea";
  const gameId = readField(formData, "gameId");
  const externalName = readField(formData, "externalGameName");
  const externalGenre = readField(formData, "externalGameGenre");
  const genre = readField(formData, "genre");
  const title = readField(formData, "title");
  const body = readField(formData, "body");

  const hasExternalGame = externalName !== "" && GENRES.includes(externalGenre);
  return {
    game: isIdea
      ? undefined
      : !gameId && !hasExternalGame
        ? "Escolha o jogo desta publicação"
        : hasExternalGame
          ? validateCover(formData.get("externalGameCover"))
          : undefined,
    genre: isIdea && !GENRES.includes(genre) ? "Escolha o gênero" : undefined,
    title: !title
      ? "Escreva um título"
      : title.length > TITLE_MAX_LENGTH
        ? `Use até ${TITLE_MAX_LENGTH} caracteres`
        : undefined,
    body: body ? undefined : "Escreva o conteúdo",
  };
}

const hasErrors = (errors: PostFormState["errors"]) =>
  Object.values(errors).some(Boolean);

// Ainda não há backend: nada é gravado. Com a API pronta, crie ou atualize a
// publicação (e o jogo externo, se houver) antes do redirect.
export async function createPost(
  _state: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const errors = validatePost(formData);
  if (hasErrors(errors)) return { errors };
  await flashToast("postCreated");
  redirect(ROUTES.home);
}

export async function updatePost(
  _state: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  const errors = validatePost(formData);
  if (hasErrors(errors)) return { errors };
  // Com a API: atualize a publicação formData.get("postId").
  await flashToast("postUpdated");
  redirect(ROUTES.myPosts);
}
