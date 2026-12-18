import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// First gate: no session cookie -> Sign In. Role checks happen in the dashboard layout and on the server.
export function middleware(req) {
  if (!getSessionCookie(req)) {
    const url = new URL("/sign-in", req.url);
    url.searchParams.set("redirect", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*", "/profile/:path*", "/menu/:id", "/payment/:path*"] };
