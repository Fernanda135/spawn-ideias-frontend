// Dados de exemplo enquanto não há API. Com o backend pronto, troque cada
// constante pela chamada correspondente.
import type { Post } from "@/components/post/post-card";
import type { Game, Person, UserRole } from "./types";

export type FeedPost = Post & {
  id: string;
  /** Publicação de base que esta repete (o feed repete 5 até 15). */
  baseId: string;
};

export type PostComment = {
  id: string;
  author: Person;
  minutesAgo: number;
  body: string;
  likes: number;
  liked?: boolean;
};

type PostDetails = {
  /** Texto completo, em parágrafos. Sem ele, usa o resumo do feed. */
  paragraphs?: string[];
  comments: PostComment[];
  authorStats?: { posts: number; likes: number };
};

export type CurrentUser = Person & {
  role: UserRole;
  email: string;
  /** Mês em que criou a conta, como "mar. 2024". */
  memberSince: string;
  passwordChanged: string;
  stats: { posts: number; likes: number; comments: number };
};

export const CURRENT_USER: CurrentUser = {
  name: "Marina Alves",
  initials: "MA",
  tone: "lavender",
  role: "player",
  email: "marina@email.example",
  memberSince: "mar. 2024",
  passwordChanged: "há 3 meses",
  stats: { posts: 27, likes: 3410, comments: 184 },
};

export type FollowedDeveloper = Person & {
  href: string;
  followers: number;
  games: number;
};

export const FOLLOWING: FollowedDeveloper[] = [
  {
    name: "Lumen Studio",
    initials: "LS",
    tone: "mint",
    href: "/developers/lumen-studio",
    followers: 1284,
    games: 2,
  },
  {
    name: "Vela Jogos",
    initials: "VJ",
    tone: "apricot",
    href: "/developers/vela-jogos",
    followers: 642,
    games: 1,
  },
  {
    name: "Oficina 8",
    initials: "O8",
    tone: "blue",
    href: "/developers/oficina-8",
    followers: 310,
    games: 1,
  },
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
  description:
    "Roguelike de escalada em que cada andar é gerado na hora. Morreu, recomeça do térreo com o que aprendeu.",
};
const ECOS: Game = {
  id: "ecos-de-vidro",
  name: "Ecos de Vidro",
  genre: "Aventura",
  developer: "Vela Jogos",
  coverUrl: cover("ecos-de-vidro"),
  description:
    "Aventura narrativa num litoral abandonado, guiada pelas luzes de um farol.",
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

const NEON: Game = {
  id: "rua-de-neon",
  name: "Rua de Neon",
  genre: "Corrida",
  developer: "Brasa Games",
  coverUrl: cover("rua-de-neon"),
};
const ARENA: Game = {
  id: "arena-pixel",
  name: "Arena Pixel",
  genre: "Luta",
  developer: "Casa Ruído",
  coverUrl: cover("arena-pixel"),
};
// Jogo externo.
const MARE: Game = {
  id: "mare-alta",
  name: "Maré Alta",
  genre: "Estratégia",
  coverUrl: cover("mare-alta"),
};

/** Jogos que podem ser escolhidos numa publicação. */
export const PLATFORM_GAMES: Game[] = [
  TORRE,
  ECOS,
  BLOCO,
  SINAL,
  FORJA,
  NEON,
  ARENA,
  MARE,
];

const BASE_POSTS: Omit<FeedPost, "baseId">[] = [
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
  return { ...post, id: `${post.id}-${i + 1}`, baseId: post.id };
});

export type GameWithPosts = Game & {
  posts: number;
  /** Há quantos dias o jogo entrou na plataforma, para a aba Recentes. */
  addedDaysAgo: number;
};

/** Jogos da página Jogos, dos mais comentados para os menos. */
export const GAMES: GameWithPosts[] = [
  { ...TORRE, posts: 312, addedDaysAgo: 420 },
  { ...ECOS, posts: 208, addedDaysAgo: 300 },
  { ...BLOCO, posts: 177, addedDaysAgo: 150 },
  { ...SINAL, posts: 96, addedDaysAgo: 40 },
  { ...NEON, posts: 61, addedDaysAgo: 12 },
  { ...ARENA, posts: 43, addedDaysAgo: 90 },
  { ...MARE, posts: 27, addedDaysAgo: 3 },
  { ...FORJA, posts: 24, addedDaysAgo: 7 },
];

export const TOP_GAMES = GAMES.slice(0, 4);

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

/** Desenvolvedores da plataforma, pelo nome, para avatar e destaque. */
export const DEVELOPERS: Record<string, Person> = {
  "Lumen Studio": { name: "Lumen Studio", initials: "LS", tone: "mint" },
  "Vela Jogos": { name: "Vela Jogos", initials: "VJ", tone: "apricot" },
  "Oficina 8": { name: "Oficina 8", initials: "O8", tone: "blue" },
};

const POST_DETAILS: Record<string, PostDetails> = {
  "coop-local": {
    paragraphs: [
      "Jogo Torre Sem Fim com meu irmão no mesmo sofá e a gente sente falta de dividir a mesma run. Hoje só dá para revezar o controle entre os andares.",
      "Minha sugestão: vida compartilhada entre os dois personagens e loot separado, para ninguém disputar o mesmo item.",
    ],
    authorStats: { posts: 27, likes: 3410 },
    comments: [
      {
        id: "c1",
        author: DEVELOPERS["Lumen Studio"],
        minutesAgo: 40,
        body: "O cooperativo local está em desenvolvimento e deve chegar na próxima grande atualização. Loot separado já está decidido; vida compartilhada ainda estamos testando.",
        likes: 312,
      },
      {
        id: "c2",
        author: { name: "Rafael Beta", initials: "RB", tone: "coral" },
        minutesAgo: 60,
        body: "Apoio muito. Se a câmera dividir só quando necessário, já resolve os andares grandes do bioma de gelo.",
        likes: 214,
        liked: true,
      },
      {
        id: "c3",
        author: { name: "João Pedro", initials: "JP", tone: "mint" },
        minutesAgo: 50,
        body: "Só peço que dê para desligar o loot separado em runs competitivas.",
        likes: 61,
      },
    ],
  },
  "salvamento-cena": {
    authorStats: { posts: 8, likes: 912 },
    comments: [
      {
        id: "c1",
        author: { name: "Lia Moraes", initials: "LM", tone: "mint" },
        minutesAgo: 180,
        body: "Aconteceu comigo também, na cena do barco no capítulo 2.",
        likes: 34,
      },
    ],
  },
};

/** Publicações de quem está logado, mais recentes primeiro. */
export const MY_POSTS: FeedPost[] = [
  FEED_POSTS[0],
  {
    id: "gravidade-musical",
    baseId: "gravidade-musical",
    author: CURRENT_USER,
    timeLabel: "há 2 semanas",
    category: "idea",
    title: "Plataforma 2D em que a gravidade muda com a música",
    body: "Cada fase segue uma faixa; nos refrões a gravidade inverte.",
    suggestedGenre: "Plataforma",
    likes: 188,
    comments: 12,
  },
  {
    id: "legendas-tela-cheia",
    baseId: "legendas-tela-cheia",
    author: CURRENT_USER,
    timeLabel: "há 1 mês",
    category: "complaint",
    title: "Legendas somem quando o jogo está em tela cheia",
    body: "Acontece no capítulo 2 em monitores ultrawide.",
    game: ECOS,
    likes: 96,
    comments: 9,
  },
];

export function getPost(id: string) {
  const post = [...FEED_POSTS, ...MY_POSTS].find((item) => item.id === id);
  if (!post) return undefined;
  const details = POST_DETAILS[post.baseId];
  if (!details) {
    // Sem comentários de exemplo: o total fica zero, para não dizer "41
    // comentários" com a lista vazia.
    return {
      post,
      paragraphs: [post.body],
      comments: [],
      totalComments: 0,
      authorStats: undefined,
    };
  }
  return {
    post,
    paragraphs: details.paragraphs ?? [post.body],
    comments: details.comments,
    totalComments: post.comments,
    authorStats: details.authorStats,
  };
}
