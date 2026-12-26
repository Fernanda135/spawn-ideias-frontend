export const ROUTES = {
  home: "/",
  games: "/games",
  developers: "/developers",
  myPosts: "/my-posts",
  myGames: "/my-games",
  newGame: "/my-games/new",
  profile: "/profile",
  newPost: "/new-post",
  search: "/search",
  editProfile: "/profile/edit",
  following: "/profile/following",
  myComments: "/profile/comments",
  followers: "/profile/followers",
  gamePosts: "/profile/game-posts",
} as const;

export const developerHref = (id: string) => `/developers/${id}`;
export const gameHref = (id: string) => `/games/${id}`;
/** Nova publicação com o jogo já escolhido. */
export const newPostAboutGameHref = (gameId: string) =>
  `/new-post?game=${encodeURIComponent(gameId)}`;
export const postHref = (id: string) => `/posts/${id}`;
/** Âncora da seção de comentários na página da publicação. */
export const COMMENTS_ANCHOR = "comentarios";
export const postCommentsHref = (id: string) =>
  `${postHref(id)}#${COMMENTS_ANCHOR}`;
export const editPostHref = (id: string) => `/my-posts/${id}/edit`;
/** Gerenciar um jogo do estúdio logado. */
export const myGameHref = (id: string) => `/my-games/${id}`;
export const editGameHref = (id: string) => `/my-games/${id}/edit`;
