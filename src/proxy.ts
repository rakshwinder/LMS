import createMiddleware from "next-intl/middleware";
import {NextRequest, NextResponse} from "next/server";
import {decrypt, SESSION_COOKIE_NAME} from "@/app/lib/session";
import {routing} from "@/i18n/routing";
import {getLocaleFromPathname, stripLocaleFromPathname} from "@/i18n/server";

const handleI18nRouting = createMiddleware(routing);

const protectedRoutes = ["/dashboard", "/profile"];
const publicRoutes = ["/", "/auth/login", "/auth/signup", "/auth/forgot-password"];

function matchesRoute(pathname: string, route: string) {
  if (route === "/") {
    return pathname === route;
  }

  return pathname === route || pathname.startsWith(`${route}/`);
}

export async function proxy(req: NextRequest) {
  const response = handleI18nRouting(req);

  if (!response.ok) {
    return response;
  }

  const effectiveUrl = response.headers.get("x-middleware-rewrite") ?? req.url;
  const {pathname} = new URL(effectiveUrl);
  const locale = getLocaleFromPathname(pathname);
  const pathnameWithoutLocale = stripLocaleFromPathname(pathname);
  const isProtectedRoute = protectedRoutes.some((route) =>
    matchesRoute(pathnameWithoutLocale, route)
  );
  const isPublicRoute = publicRoutes.some((route) =>
    matchesRoute(pathnameWithoutLocale, route)
  );
  const cookie = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await decrypt(cookie);

  if (isProtectedRoute && !session?.userId) {
    const loginUrl = new URL(`/${locale}/auth/login`, req.url);

    if (pathname.startsWith("/") && !pathname.startsWith("//")) {
      loginUrl.searchParams.set("redirect", pathname);
    }

    return NextResponse.redirect(loginUrl);
  }

  if (
    isPublicRoute &&
    session?.userId &&
    !pathnameWithoutLocale.startsWith("/dashboard")
  ) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, req.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
