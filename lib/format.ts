const numberFormat = new Intl.NumberFormat("pt-BR", { useGrouping: "always" });

export function formatNumber(value: number) {
  return numberFormat.format(value);
}

export function formatCount(value: number, singular: string, plural: string) {
  return `${formatNumber(value)} ${value === 1 ? singular : plural}`;
}
