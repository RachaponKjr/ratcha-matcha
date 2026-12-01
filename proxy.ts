import { NextResponse, type NextRequest } from "next/server";
import { detectLocale, isLocale, localeCookie } from "@/lib/i18n/config";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (isLocale(url.pathname.split("/")[1])) return;

  const preference = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(preference)
    ? preference
    : detectLocale(request.headers.get("accept-language"));

  url.pathname = `/${locale}${url.pathname === "/" ? "" : url.pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!api(?:/|$)|_next(?:/|$)|.*\\..*).*)"],
};
