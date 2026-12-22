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
  name: string;
  genre: string;
  developer: string;
  coverUrl: string;
};

export const CATEGORY_LABELS: Record<Category, string> = {
  idea: "Ideia de jogo novo",
  update: "Sugestão de atualização",
  complaint: "Reclamação",
};
