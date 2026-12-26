// Avisos que uma ação no servidor deixa para a próxima página mostrar (a
// ação termina com redirect, então quem mostra o aviso é a página seguinte).
// O cookie guarda só a chave; o texto fica aqui, para o cookie nunca virar
// texto arbitrário na tela.

export const TOAST_COOKIE = "spawn_toast";

export const TOAST_MESSAGES = {
  postCreated: "Publicação criada",
  postUpdated: "Alterações salvas",
  profileUpdated: "Perfil atualizado",
  gameCreated: "Jogo cadastrado",
  gameUpdated: "Alterações salvas",
} as const;

export type ToastKey = keyof typeof TOAST_MESSAGES;

export function isToastKey(value: string): value is ToastKey {
  return Object.hasOwn(TOAST_MESSAGES, value);
}
