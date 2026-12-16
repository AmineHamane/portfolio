import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, localeOfPath, localePath, pickLocale } from "@/lib/locales";

/**
 * Every page lives under /fr or /en. A path without a locale ("/", "/cv")
 * is sent to the visitor's locale: a saved choice first, then French for
 * visitors in Québec, then the browser's language, then English.
 * The fragment (#project/...) survives the redirect: browsers keep it.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (localeOfPath(pathname)) return NextResponse.next();

  const locale = pickLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    country: request.headers.get("x-vercel-ip-country"),
    region: request.headers.get("x-vercel-ip-country-region"),
    acceptLanguage: request.headers.get("accept-language"),
  });

  const url = request.nextUrl.clone();
  url.pathname = localePath(locale, pathname);
  const response = NextResponse.redirect(url, 307);
  // The answer depends on who asks: never cache it.
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Cookie, Accept-Language");
  return response;
}

export const config = {
  // Pages only: skip Next internals and any path with a file extension
  // (PDFs, images, favicon, robots.txt, sitemap.xml).
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
