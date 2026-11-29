import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, configuredAccessCode, isValidToken } from "@/server/access/access-token";

function deny(request: NextRequest): NextResponse {
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Access code required." }, { status: 401 });
  }
  const login = new URL("/access", request.url);
  login.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(login);
}

export async function proxy(request: NextRequest) {
  const code = configuredAccessCode();
  if (!code) return NextResponse.next();
  const allowed = await isValidToken(request.cookies.get(ACCESS_COOKIE)?.value, code);
  return allowed ? NextResponse.next() : deny(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|access|api/access).*)"],
};
