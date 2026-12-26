// Regras da capa do jogo, usadas no formulário e na validação do servidor.

export const COVER_TYPES = ["image/png", "image/jpeg"];
export const MAX_COVER_MB = 5;
export const MAX_COVER_BYTES = MAX_COVER_MB * 1024 * 1024;

/** Sem arquivo (o campo vazio envia um File vazio), não há o que validar. */
export function validateGameCover(cover: FormDataEntryValue | null) {
  if (!(cover instanceof File) || cover.size === 0) return;
  if (!COVER_TYPES.includes(cover.type)) return "Escolha uma imagem PNG ou JPG.";
  if (cover.size > MAX_COVER_BYTES) {
    return `A imagem passa de ${MAX_COVER_MB} MB. Escolha uma menor.`;
  }
}
