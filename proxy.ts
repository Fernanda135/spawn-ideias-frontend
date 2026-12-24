import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

const AUTH_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

export function proxy(request: NextRequest) {
  const isLoggedIn = request.cookies.has(SESSION_COOKIE);
  const isAuthRoute = AUTH_ROUTES.includes(request.nextUrl.pathname);

  if (!isLoggedIn && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Todas as páginas, menos os arquivos internos do Next e os estáticos.
  matcher: ["/((?!_next/|.*\\.[^/]+$).*)"],
};
