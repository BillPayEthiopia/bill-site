import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/logos/") ||
    pathname === "/under-construction.svg" ||
    pathname.startsWith("/solutions/") ||
    pathname.startsWith("/partners/") ||
    pathname.startsWith("/social/") ||
    pathname.startsWith("/security/") ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.svg"
  ) {
    return NextResponse.next();
  }

  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  if (pathname === "/under-construction") {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/under-construction", request.url));
}
