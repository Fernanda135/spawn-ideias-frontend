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

export function formatCount(value: number, singular: string, plural: string) {
  return `${formatNumber(value)} ${value === 1 ? singular : plural}`;
}
