export const ROUTES = {
  home: "/",
  games: "/games",
  developers: "/developers",
  myPosts: "/my-posts",
  myGames: "/my-games",
  profile: "/profile",
  newPost: "/new-post",
  search: "/search",
  editProfile: "/profile/edit",
  following: "/profile/following",
  myComments: "/profile/comments",
} as const;

export const developerHref = (id: string) => `/developers/${id}`;
export const gameHref = (id: string) => `/games/${id}`;
/** Nova publicação com o jogo já escolhido. */
export const newPostAboutGameHref = (gameId: string) =>
  `/new-post?game=${encodeURIComponent(gameId)}`;
export const postHref = (id: string) => `/posts/${id}`;
export const editPostHref = (id: string) => `/my-posts/${id}/edit`;
