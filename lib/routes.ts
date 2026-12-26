export const ROUTES = {
  home: "/",
  games: "/games",
  developers: "/developers",
  myPosts: "/my-posts",
  myGames: "/my-games",
  profile: "/profile",
  newPost: "/new-post",
  search: "/search",
} as const;

export const postHref = (id: string) => `/posts/${id}`;
