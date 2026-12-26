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

export const gameHref = (id: string) => `/games/${id}`;
export const postHref = (id: string) => `/posts/${id}`;
export const editPostHref = (id: string) => `/my-posts/${id}/edit`;
