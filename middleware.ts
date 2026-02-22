import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * NOTE: middleware runs on Edge Runtime and CANNOT read localStorage.
 * Auth is enforced client-side via AuthGuard (components/AuthGuard.tsx).
 * This middleware only handles root-level redirects.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect bare root to login
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
