// Dados de exemplo enquanto não há API. Com o backend pronto, troque cada
// constante pela chamada correspondente.
import type { Post } from "@/components/post/post-card";
import type { Game, Person, UserRole } from "./types";

export type FeedPost = Post & { id: string };

export type CurrentUser = Person & { role: UserRole };

export const CURRENT_USER: CurrentUser = {
  name: "Marina Alves",
  initials: "MA",
  tone: "lavender",
  role: "player",
};

export const FOLLOWING = [
  { name: "Lumen Studio", initials: "LS", href: "/developers/lumen-studio" },
  { name: "Vela Jogos", initials: "VJ", href: "/developers/vela-jogos" },
  { name: "Oficina 8", initials: "O8", href: "/developers/oficina-8" },
];

/** Imagem do Lorem Picsum: a mesma semente sempre devolve a mesma foto. */
export function picsum(seed: string, width: number, height: number) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

// Capas em retrato 3:4, como no GameCard.
const cover = (seed: string) => picsum(seed, 480, 640);

const TORRE: Game = {
  id: "torre-sem-fim",
  name: "Torre Sem Fim",
  genre: "Roguelike",
  developer: "Lumen Studio",
  coverUrl: cover("torre-sem-fim"),
};
const ECOS: Game = {
  id: "ecos-de-vidro",
  name: "Ecos de Vidro",
  genre: "Aventura",
  developer: "Vela Jogos",
  coverUrl: cover("ecos-de-vidro"),
};
const BLOCO: Game = {
  id: "bloco-a-bloco",
  name: "Bloco a Bloco",
  genre: "Sandbox",
  developer: "Oficina 8",
  coverUrl: cover("bloco-a-bloco"),
};
// Jogo externo: adicionado por um jogador, sem desenvolvedor na plataforma.
const SINAL: Game = {
  id: "sinal-verde",
  name: "Sinal Verde",
  genre: "Terror",
  coverUrl: cover("sinal-verde"),
};
const FORJA: Game = {
  id: "pequena-forja",
  name: "Pequena Forja",
  genre: "Simulação",
  developer: "Lumen Studio",
  coverUrl: cover("pequena-forja"),
};

/** Jogos que podem ser escolhidos numa publicação. */
export const PLATFORM_GAMES: Game[] = [TORRE, ECOS, BLOCO, SINAL, FORJA];

const BASE_POSTS: FeedPost[] = [
  {
    id: "coop-local",
    author: { name: "Marina Alves", initials: "MA", tone: "lavender" },
    timeLabel: "há 2 h",
    category: "update",
    title: "Modo cooperativo local com tela dividida para dois jogadores",
    body: "Jogo com meu irmão no mesmo sofá e a gente sente falta de dividir a run. Poderia ter vida compartilhada e loot separado para não virar briga.",
    game: TORRE,
    likes: 1204,
    liked: true,
    comments: 148,
  },
  {
    id: "salvamento-cena",
    author: { name: "Kauê Ramos", initials: "KR", tone: "sand" },
    timeLabel: "há 5 h",
    category: "complaint",
    title: "O salvamento automático apaga o progresso ao fechar durante uma cena",
    body: "Aconteceu duas vezes no capítulo 3. Fechei o jogo durante a cena do farol e voltei para o início do capítulo.",
    imageUrl: picsum("salvamento-cena", 1200, 600),
    game: ECOS,
    likes: 486,
    comments: 73,
  },
  {
    id: "fliperama-90",
    author: { name: "Tati Souza", initials: "TS", tone: "sky" },
    timeLabel: "há 1 dia",
    category: "idea",
    title: "Jogo de administrar um fliperama dos anos 90 no centro da cidade",
    body: "Você compra máquinas usadas, conserta placas, organiza campeonatos de fim de semana e decide quais jogos ficam na vitrine.",
    suggestedGenre: "Simulação",
    likes: 302,
    comments: 41,
  },
  {
    id: "blocos-agua",
    author: { name: "Rafael Beta", initials: "RB", tone: "coral" },
    timeLabel: "há 1 dia",
    category: "update",
    title: "Blocos de água que escorrem para os andares de baixo",
    body: "Hoje a água fica parada onde a gente coloca. Se ela escorresse, dava para fazer cachoeiras e irrigação nas fazendas.",
    game: BLOCO,
    likes: 158,
    comments: 22,
  },
  {
    id: "sinal-legendas",
    author: { name: "Lia Moraes", initials: "LM", tone: "mint" },
    timeLabel: "há 2 dias",
    category: "complaint",
    title: "As legendas somem antes do fim das falas no rádio",
    body: "Nas transmissões do rádio a legenda dura metade do áudio. Quem joga sem som perde as pistas do caminho.",
    game: SINAL,
    likes: 97,
    comments: 15,
  },
];

// Repete as publicações de base até 15, para o feed ter o que rolar.
const FEED_SIZE = 15;
export const FEED_POSTS: FeedPost[] = Array.from({ length: FEED_SIZE }, (_, i) => {
  const post = BASE_POSTS[i % BASE_POSTS.length];
  return { ...post, id: `${post.id}-${i + 1}` };
});

export const TOP_GAMES = [
  { ...TORRE, posts: 312 },
  { ...ECOS, posts: 208 },
  { ...BLOCO, posts: 177 },
  { ...SINAL, posts: 96 },
];

export const SUGGESTED_DEVELOPERS: { developer: Person; followers: number }[] = [
  {
    developer: { name: "Brasa Games", initials: "BG", tone: "apricot" },
    followers: 418,
  },
  {
    developer: { name: "Casa Ruído", initials: "CR", tone: "gray" },
    followers: 205,
  },
];
