import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

const COOKIE_NAME = "nubac_admin_session";

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin routes — protect with session cookie (except login page)
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") {
      return NextResponse.next();
    }

    const token = request.cookies.get(COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    // Cookie exists — let the page load (API routes do full HMAC verification)
    return NextResponse.next();
  }

  // All other routes — i18n middleware
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|images|favicon|.*\\..*).*)"],
};
