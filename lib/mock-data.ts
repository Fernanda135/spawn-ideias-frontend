// Dados de exemplo enquanto não há API. Com o backend pronto, troque cada
// constante pela chamada correspondente.
import type { Post } from "@/components/post/post-card";
import { developerHref } from "./routes";
import type { Game, Person, UserRole } from "./types";

export type FeedPost = Post & {
  id: string;
  /** Publicação de base que esta repete (o feed repete 5 até 15). */
  baseId: string;
  /** Em Meus jogos: o desenvolvedor do jogo ainda não comentou. */
  awaitingReply?: boolean;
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
  /** Só para desenvolvedor. */
  bio?: string;
  /** Só para desenvolvedor: site, sem "https://". */
  site?: string;
};

/** Jogadora de exemplo: autora das publicações e comentários de exemplo. */
const MARINA: CurrentUser = {
  name: "Marina Alves",
  initials: "MA",
  tone: "lavender",
  role: "player",
  email: "marina@email.example",
  memberSince: "mar. 2024",
  passwordChanged: "há 3 meses",
  stats: { posts: 27, likes: 3410, comments: 184 },
};

/** Desenvolvedor de exemplo: o estúdio Lumen Studio. */
const LUMEN_STUDIO_USER: CurrentUser = {
  name: "Lumen Studio",
  initials: "LS",
  tone: "mint",
  role: "developer",
  email: "contato@lumenstudio.example",
  memberSince: "jan. 2024",
  passwordChanged: "há 1 mês",
  stats: { posts: 5, likes: 0, comments: 18 },
  bio: "Estúdio independente de Recife. Fazemos roguelikes para jogar no sofá.",
  site: "lumenstudio.example",
};

// Quem está logado enquanto não há login de verdade: troque para "player"
// para ver o app como jogadora (Marina) ou "developer" para ver como
// desenvolvedor (Lumen Studio). O next dev atualiza na hora.
const DEMO_ROLE: UserRole = "developer";

export const CURRENT_USER: CurrentUser =
  DEMO_ROLE === "developer" ? LUMEN_STUDIO_USER : MARINA;

export type FollowedDeveloper = Person & {
  href: string;
  followers: number;
  games: number;
};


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
  site: "torresemfim.example",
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
  site: "pequenaforja.example",
  description: "Simulador aconchegante de ferraria em uma vila pequena.",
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

// Publicações que aparecem só na página do jogo (o feed usa as de base).
const GAME_ONLY_BASE: Omit<FeedPost, "baseId">[] = [
  {
    id: "legendas-tela-cheia",
    author: { name: "Rafa Lima", initials: "RL", tone: "sky" },
    timeLabel: "há 2 dias",
    category: "complaint",
    title: "Legendas somem quando o jogo está em tela cheia",
    body: "No modo janela as legendas aparecem normalmente. Em tela cheia, somem a partir do segundo capítulo.",
    game: ECOS,
    likes: 76,
    comments: 11,
  },
  {
    id: "bestiario-fraquezas",
    author: { name: "Tati Souza", initials: "TS", tone: "sky" },
    timeLabel: "há 3 dias",
    category: "update",
    title: "Bestiário com as fraquezas dos inimigos já encontrados",
    body: "Depois de enfrentar um inimigo, ele poderia entrar num bestiário com as fraquezas que a gente já descobriu.",
    game: TORRE,
    likes: 245,
    comments: 33,
  },
  {
    id: "chefe-andar-12",
    author: { name: "João Pedro", initials: "JP", tone: "mint" },
    timeLabel: "há 3 h",
    category: "complaint",
    title: "Chefe do andar 12 trava a partida se morrer durante a fase 2",
    body: "A tela congela com a música tocando. Só fechando o jogo pelo gerenciador de tarefas.",
    game: TORRE,
    likes: 211,
    comments: 22,
  },
  {
    id: "mapa-andares",
    author: { name: "Bia Lopes", initials: "BL", tone: "peach" },
    timeLabel: "há 2 dias",
    category: "update",
    title: "Mapa dos andares já visitados na run atual",
    body: "Depois do andar 20 fica difícil lembrar onde ficou a loja. Um mapa simples, só com as salas vistas, já ajudaria.",
    game: TORRE,
    likes: 534,
    comments: 61,
  },
  {
    id: "farol-diario",
    author: { name: "Nina Prado", initials: "NP", tone: "sky" },
    timeLabel: "há 6 h",
    category: "update",
    title: "Diário com as pistas que o farol já mostrou",
    body: "As luzes do farol somem rápido. Um diário com as pistas já vistas evitaria voltar ao mesmo ponto da praia.",
    game: ECOS,
    likes: 189,
    comments: 17,
  },
  {
    id: "forja-fila",
    author: { name: "Caio Mendes", initials: "CM", tone: "sand" },
    timeLabel: "há 1 dia",
    category: "update",
    title: "Fila de encomendas na bigorna",
    body: "Hoje dá para forjar uma peça por vez. Uma fila de encomendas deixaria a gente cuidar da loja enquanto a forja trabalha.",
    game: FORJA,
    likes: 88,
    comments: 9,
  },
  {
    id: "neon-chuva",
    author: { name: "Davi Rocha", initials: "DR", tone: "coral" },
    timeLabel: "há 8 h",
    category: "complaint",
    title: "Na pista com chuva o carro some atrás do reflexo",
    body: "Com o efeito de chuva ligado, o reflexo do neon cobre o carro na curva da ponte.",
    game: NEON,
    likes: 64,
    comments: 12,
  },
  {
    id: "arena-treino",
    author: { name: "Lia Moraes", initials: "LM", tone: "mint" },
    timeLabel: "há 3 dias",
    category: "update",
    title: "Modo treino com os golpes na tela",
    body: "Quem está começando não sabe os comandos dos especiais. Um treino que mostra o golpe na tela ajudaria muito.",
    game: ARENA,
    likes: 120,
    comments: 14,
  },
  {
    id: "mare-tutorial",
    author: { name: "Kauê Ramos", initials: "KR", tone: "sand" },
    timeLabel: "há 4 dias",
    category: "update",
    title: "Tutorial das marés no primeiro mapa",
    body: "Perdi três partidas até entender que a maré muda a cada cinco turnos. Um aviso no primeiro mapa resolveria.",
    game: MARE,
    likes: 41,
    comments: 6,
  },
];
const GAME_ONLY_POSTS: FeedPost[] = GAME_ONLY_BASE.map((post) => ({
  ...post,
  baseId: post.id,
}));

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
  /** Quantas das publicações são sugestões de atualização; o resto são
   * reclamações (ideias de jogo novo não têm jogo). */
  updates: number;
  /** Curtidas somadas das publicações sobre o jogo. */
  likes: number;
  /** Publicações ainda sem comentário do desenvolvedor (só nos jogos com
   * desenvolvedor na plataforma). */
  awaitingReply?: number;
};

/** Jogos da página Jogos, dos mais comentados para os menos. */
export const GAMES: GameWithPosts[] = [
  { ...TORRE, posts: 312, addedDaysAgo: 420, updates: 204, likes: 2890, awaitingReply: 12 },
  { ...ECOS, posts: 208, addedDaysAgo: 300, updates: 120, likes: 1740 },
  { ...BLOCO, posts: 177, addedDaysAgo: 150, updates: 131, likes: 1205 },
  { ...SINAL, posts: 96, addedDaysAgo: 40, updates: 38, likes: 610 },
  { ...NEON, posts: 61, addedDaysAgo: 12, updates: 35, likes: 402 },
  { ...ARENA, posts: 43, addedDaysAgo: 90, updates: 29, likes: 288 },
  { ...MARE, posts: 27, addedDaysAgo: 3, updates: 15, likes: 140 },
  { ...FORJA, posts: 24, addedDaysAgo: 7, updates: 18, likes: 171, awaitingReply: 2 },
];

export const TOP_GAMES = GAMES.slice(0, 4);

export type Developer = Person & {
  /** Usado no endereço: /developers/<id>. */
  id: string;
  href: string;
  bio: string;
  followers: number;
  /** Quantos jogos tem cadastrados na plataforma. */
  games: number;
  /** Site, sem "https://". */
  site?: string;
  /** Há quantos dias entrou na plataforma, para a aba Novos. */
  joinedDaysAgo: number;
  /** Se o usuário segue. */
  following: boolean;
};

const developer = (
  data: Omit<Developer, "href" | "games">,
): Developer => ({
  ...data,
  href: developerHref(data.id),
  games: GAMES.filter((game) => game.developer === data.name).length,
});

/** Desenvolvedores da plataforma, dos mais seguidos para os menos. */
export const PLATFORM_DEVELOPERS: Developer[] = [
  developer({
    id: "lumen-studio",
    name: "Lumen Studio",
    initials: "LS",
    tone: "mint",
    bio: "Estúdio independente de Recife. Fazemos roguelikes para jogar no sofá.",
    followers: 1284,
    site: "lumenstudio.example",
    joinedDaysAgo: 500,
    following: true,
  }),
  developer({
    id: "vela-jogos",
    name: "Vela Jogos",
    initials: "VJ",
    tone: "apricot",
    bio: "Aventuras curtas com quebra-cabeças de luz.",
    followers: 642,
    joinedDaysAgo: 320,
    following: true,
  }),
  developer({
    id: "brasa-games",
    name: "Brasa Games",
    initials: "BG",
    tone: "peach",
    bio: "Corridas arcade cheias de neon.",
    followers: 418,
    joinedDaysAgo: 20,
    following: false,
  }),
  developer({
    id: "oficina-8",
    name: "Oficina 8",
    initials: "O8",
    tone: "blue",
    bio: "Ferramentas e jogos de construção.",
    followers: 310,
    joinedDaysAgo: 200,
    following: true,
  }),
  developer({
    id: "casa-ruido",
    name: "Casa Ruído",
    initials: "CR",
    tone: "gray",
    bio: "Jogos de luta em pixel art.",
    followers: 205,
    joinedDaysAgo: 95,
    following: false,
  }),
];

const person = ({ name, initials, tone }: Developer): Person => ({
  name,
  initials,
  tone,
});

/** Desenvolvedores que o usuário segue (barra lateral, perfil). */
export const FOLLOWING: FollowedDeveloper[] = PLATFORM_DEVELOPERS.filter(
  // Logado como estúdio, ele não aparece entre os que segue.
  (item) => item.following && item.name !== CURRENT_USER.name,
).map((item) => ({
  ...person(item),
  href: item.href,
  followers: item.followers,
  games: item.games,
}));

/** Sugestões de quem seguir, na home. */
export const SUGGESTED_DEVELOPERS: { developer: Person; followers: number }[] =
  PLATFORM_DEVELOPERS.filter((item) => !item.following).map((item) => ({
    developer: person(item),
    followers: item.followers,
  }));

/** Desenvolvedores da plataforma, pelo nome, para avatar e destaque. */
export const DEVELOPERS: Record<string, Person> = Object.fromEntries(
  PLATFORM_DEVELOPERS.map((item) => [item.name, person(item)]),
);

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
  "chefe-andar-12": {
    comments: [
      {
        id: "c1",
        author: MARINA,
        minutesAgo: 150,
        body: "Aconteceu comigo também, sempre na transição da fase 2 para a 3.",
        likes: 18,
      },
      {
        id: "c2",
        author: DEVELOPERS["Lumen Studio"],
        minutesAgo: 90,
        body: "Obrigado pelos detalhes! Já conseguimos repetir o problema e a correção entra na próxima atualização.",
        likes: 96,
      },
    ],
  },
  "legendas-tela-cheia": {
    comments: [
      {
        id: "c1",
        author: MARINA,
        minutesAgo: 1440,
        body: "Aqui no notebook acontece o mesmo. No modo janela as legendas voltam.",
        likes: 9,
      },
    ],
  },
  "bestiario-fraquezas": {
    comments: [
      {
        id: "c1",
        author: MARINA,
        minutesAgo: 2880,
        body: "Seria ótimo se mostrasse também em qual andar cada inimigo aparece.",
        likes: 27,
      },
      {
        id: "c2",
        author: { name: "Rafael Beta", initials: "RB", tone: "coral" },
        minutesAgo: 2000,
        body: "E se desse para marcar os inimigos favoritos para treinar contra eles.",
        likes: 12,
      },
    ],
  },
};

/** Publicações de quem está logado, mais recentes primeiro. */
export type MyComment = {
  id: string;
  body: string;
  postId: string;
  postTitle: string;
  gameName?: string;
  minutesAgo: number;
};

/** Comentários do usuário, tirados das próprias publicações (assim a página
 * Meus comentários e a da publicação sempre batem), dos mais recentes para
 * os mais antigos. */
export const MY_COMMENTS: MyComment[] = [
  ...FEED_POSTS.slice(0, BASE_POSTS.length),
  ...GAME_ONLY_POSTS,
]
  .flatMap((post) =>
    (POST_DETAILS[post.baseId]?.comments ?? [])
      .filter((comment) => comment.author.name === CURRENT_USER.name)
      .map((comment) => ({
        id: `${post.id}-${comment.id}`,
        body: comment.body,
        postId: post.id,
        postTitle: post.title,
        gameName: post.game?.name,
        minutesAgo: comment.minutesAgo,
      })),
  )
  .sort((a, b) => a.minutesAgo - b.minutesAgo);

// Publicações de exemplo da Marina.
const MARINA_POSTS: FeedPost[] = [
  FEED_POSTS[0],
  {
    id: "gravidade-musical",
    baseId: "gravidade-musical",
    author: MARINA,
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
    author: MARINA,
    timeLabel: "há 1 mês",
    category: "complaint",
    title: "Legendas somem quando o jogo está em tela cheia",
    body: "Acontece no capítulo 2 em monitores ultrawide.",
    game: ECOS,
    likes: 96,
    comments: 9,
  },
];

/** Publicações do usuário logado (como desenvolvedor, nenhuma por enquanto). */
export const MY_POSTS: FeedPost[] = MARINA_POSTS.filter(
  (post) => post.author.name === CURRENT_USER.name,
);

/** Desenvolvedor da plataforma pelo nome. */
export function getDeveloper(name: string) {
  return PLATFORM_DEVELOPERS.find((item) => item.name === name);
}

/** Publicações sobre os jogos que passam no filtro, das mais recentes para as
 * mais antigas: uma de cada publicação de base do feed, mais as que só
 * aparecem nas páginas de jogo e de desenvolvedor. */
function postsAboutGames(matches: (game: Game) => boolean) {
  const feedPosts = FEED_POSTS.slice(0, BASE_POSTS.length);
  return [...feedPosts, ...GAME_ONLY_POSTS]
    .filter((post) => post.game && matches(post.game))
    .sort((a, b) => RECENCY.indexOf(a.timeLabel) - RECENCY.indexOf(b.timeLabel));
}

/** Página do jogo: o jogo, o desenvolvedor e as publicações sobre ele. */
export function getGame(id: string) {
  const game = GAMES.find((item) => item.id === id);
  if (!game) return undefined;
  return {
    game,
    developer: game.developer ? getDeveloper(game.developer) : undefined,
    posts: postsAboutGames((item) => item.id === id),
  };
}

/** Página do desenvolvedor: ele, os jogos dele e as publicações sobre eles. */
export function getDeveloperPage(id: string) {
  const developer = PLATFORM_DEVELOPERS.find((item) => item.id === id);
  if (!developer) return undefined;
  return {
    developer,
    games: GAMES.filter((game) => game.developer === developer.name),
    posts: postsAboutGames((game) => game.developer === developer.name),
  };
}

// Ordem dos rótulos de tempo dos exemplos, do mais novo para o mais antigo.
const RECENCY = [
  "há 2 h",
  "há 3 h",
  "há 5 h",
  "há 6 h",
  "há 8 h",
  "há 1 dia",
  "há 2 dias",
  "há 3 dias",
  "há 4 dias",
];

export type Follower = Person & {
  /** Há quantos dias começou a seguir. */
  followedDaysAgo: number;
  /** Mês em que começou a seguir, como "dez. 2026". */
  since: string;
};

/** Quem segue o estúdio logado, dos mais recentes para os mais antigos. */
export const MY_FOLLOWERS: Follower[] = [
  { name: "João Pedro", initials: "JP", tone: "mint", followedDaysAgo: 2, since: "dez. 2026" },
  { name: "Rafael Beta", initials: "RB", tone: "coral", followedDaysAgo: 6, since: "dez. 2026" },
  { name: "Tati Souza", initials: "TS", tone: "sky", followedDaysAgo: 12, since: "dez. 2026" },
  { name: "Kauê Ramos", initials: "KR", tone: "sand", followedDaysAgo: 25, since: "dez. 2026" },
  { name: "Marina Alves", initials: "MA", tone: "lavender", followedDaysAgo: 41, since: "nov. 2026" },
];

/** O estúdio logado: ele, os jogos dele e as publicações sobre eles.
 * Logado como jogador, não há estúdio. */
export function getMyStudio() {
  if (CURRENT_USER.role !== "developer") return undefined;
  const developer = getDeveloper(CURRENT_USER.name);
  return developer && getDeveloperPage(developer.id);
}

/** Jogo do estúdio logado, para gerenciar: o jogo e as publicações sobre
 * ele, marcando as que ainda não têm comentário do estúdio. */
export function getMyGame(id: string) {
  const game = getMyStudio()?.games.find((item) => item.id === id);
  if (!game) return undefined;
  const posts = postsAboutGames((item) => item.id === id).map((post) => ({
    ...post,
    awaitingReply: !POST_DETAILS[post.baseId]?.comments.some(
      (comment) => comment.author.name === game.developer,
    ),
  }));
  return { game, posts };
}

export function getPost(id: string) {
  const post = [...FEED_POSTS, ...MARINA_POSTS, ...GAME_ONLY_POSTS].find(
    (item) => item.id === id,
  );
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
