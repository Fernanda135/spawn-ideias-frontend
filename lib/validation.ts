// Validações usadas pelo cadastro e pela edição de perfil.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHOTO_TYPES = ["image/png", "image/jpeg"];
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

export function validateEmail(email: string) {
  if (!email) return "Informe seu e-mail.";
  if (!EMAIL_PATTERN.test(email)) {
    return "Digite um e-mail válido, como nome@exemplo.com.";
  }
}

// O campo de foto é opcional: sem arquivo, o navegador envia um File vazio.
export function validatePhoto(photo: FormDataEntryValue | null) {
  if (!(photo instanceof File) || photo.size === 0) return;
  if (!PHOTO_TYPES.includes(photo.type))
    return "Escolha uma imagem PNG ou JPG.";
  if (photo.size > MAX_PHOTO_BYTES) {
    return "A imagem passa de 2 MB. Escolha uma menor.";
  }
}
