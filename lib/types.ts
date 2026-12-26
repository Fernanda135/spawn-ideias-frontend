export type Category = "idea" | "update" | "complaint";

export type UserRole = "player" | "developer";

export type AvatarTone =
  | "brand"
  | "mint"
  | "lavender"
  | "peach"
  | "sky"
  | "sand"
  | "coral"
  | "blue"
  | "apricot"
  | "gray";

export type Person = {
  name: string;
  initials: string;
  tone?: AvatarTone;
};

export type Game = {
  id: string;
  name: string;
  genre: string;
  /** Sem desenvolvedor, é um jogo externo: adicionado por um jogador. */
  developer?: string;
  coverUrl?: string;
  description?: string;
  /** Site do jogo, sem "https://", como "torresemfim.example". */
  site?: string;
};

export const GENRES = [
  "Ação",
  "Aventura",
  "Corrida",
  "Esporte",
  "Estratégia",
  "Luta",
  "Plataforma",
  "Puzzle",
  "Roguelike",
  "RPG",
  "Sandbox",
  "Simulação",
  "Terror",
];

export const CATEGORY_LABELS: Record<Category, string> = {
  idea: "Ideia de jogo novo",
  update: "Sugestão de atualização",
  complaint: "Reclamação",
};
