import type {NextRequest} from "next/server";
import {defaultLocale, isAppLocale, type AppLocale} from "./config";

export function getLocaleFromPathname(pathname: string): AppLocale {
  const [, maybeLocale] = pathname.split("/");
  return isAppLocale(maybeLocale) ? maybeLocale : defaultLocale;
}

export function stripLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/");
  const maybeLocale = segments[1];

  if (!isAppLocale(maybeLocale)) {
    return pathname || "/";
  }

  const rest = segments.slice(2).join("/");
  return rest ? `/${rest}` : "/";
}

export function getLocaleFromRequest(request: NextRequest): AppLocale {
  const fromQuery = request.nextUrl.searchParams.get("locale");
  if (isAppLocale(fromQuery)) {
    return fromQuery;
  }

  return getLocaleFromPathname(request.nextUrl.pathname);
}
