import { cookies } from "next/headers";
import { TOAST_COOKIE, type ToastKey } from "./toasts";

/** Numa ação no servidor, antes do redirect: a próxima página mostra o aviso. */
export async function flashToast(key: ToastKey) {
  (await cookies()).set(TOAST_COOKIE, key, {
    path: "/",
    // Curto: se a página não abrir, o aviso não aparece depois, fora de hora.
    maxAge: 30,
    sameSite: "lax",
    // O navegador precisa ler para mostrar o aviso (e apagar em seguida).
    httpOnly: false,
  });
}
