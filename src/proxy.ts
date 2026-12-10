import { NextRequest, NextResponse } from "next/server";
import {
  isLocale,
  localeCookieName,
  localeFromAcceptLanguage,
} from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const [, pathLocale] = pathname.split("/");

  if (isLocale(pathLocale)) {
    return NextResponse.next();
  }

  const savedLocale = request.cookies.get(localeCookieName)?.value;
  const locale = isLocale(savedLocale)
    ? savedLocale
    : localeFromAcceptLanguage(request.headers.get("accept-language"));
  const localizedPath = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(new URL(`${localizedPath}${search}`, request.url));

  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");

  return response;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};

