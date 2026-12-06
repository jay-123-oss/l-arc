import { NextResponse, type NextRequest } from "next/server";

/**
 * Fast gate in front of the CMS.
 *
 * Only checks that a session cookie is present — cheap, and it returns a real
 * 307 before any rendering starts, so an unauthenticated visitor never receives
 * an admin shell. Cryptographic verification (HMAC + expiry) still happens in
 * the admin layout and in every /api/admin handler, so a forged cookie gets
 * past this gate and fails there.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const hasCookie = Boolean(req.cookies.get("larc_admin")?.value);

  // /admin with no cookie is the sign-in page itself.
  if (pathname === "/admin") {
    return hasCookie
      ? NextResponse.redirect(new URL("/admin/dashboard", req.url))
      : NextResponse.next();
  }

  if (!hasCookie) {
    const url = new URL("/admin", req.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
