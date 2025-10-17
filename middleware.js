import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Define auth routes
  const authRoutes = ["/auth/signin", "/auth/signup"];
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  // Get the user's token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // If not authenticated and not on an auth or API/static route, redirect to login
  if (!token && !isAuthRoute) {
    const url = new URL("/auth/signin", request.url);
    url.searchParams.set("callbackUrl", encodeURI(request.url));
    return NextResponse.redirect(url);
  }

  // Redirect to dashboard if user is already logged in and trying to access auth routes
  if (isAuthRoute && token) {
    const url = new URL("/dashboard", request.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
      Protect all routes except:
      - auth pages (/auth/*)
      - api routes (/api/*)
      - static files (_next, favicon, etc.)
    */
    "/((?!api|auth|_next/static|_next/image|favicon.ico).*)",
  ],
};
