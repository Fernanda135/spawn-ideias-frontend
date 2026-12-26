const numberFormat = new Intl.NumberFormat("pt-BR", { useGrouping: "always" });

export function formatNumber(value: number) {
  return numberFormat.format(value);
}

/** "Roguelike, por Lumen Studio" ou "Terror, jogo externo". */
export function formatGameByline(game: { genre: string; developer?: string }) {
  return game.developer
    ? `${game.genre}, por ${game.developer}`
    : `${game.genre}, jogo externo`;
}

/** Tempo desde a publicação: "agora", "há 40 min", "há 2 h", "há 3 dias". */
export function formatTimeAgo(minutes: number) {
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  return `há ${days} ${days === 1 ? "dia" : "dias"}`;
}

export function formatCount(value: number, singular: string, plural: string) {
  return `${formatNumber(value)} ${value === 1 ? singular : plural}`;
}

/** "A", "A e B", "A, B e C". */
export function formatList(items: string[]) {
  return new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" }).format(items);
}
