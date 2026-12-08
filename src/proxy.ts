import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { requireEnv } from "@/lib/env";

const LOGIN_PATH = "/login";
const HOME_PATH = "/dashboard/scan";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet, headers) => {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`);

  if (data && isLoginPage) {
    return redirectWithCookies(HOME_PATH, request, response);
  }

  if (!data && !isLoginPage) {
    return redirectWithCookies(LOGIN_PATH, request, response);
  }

  return response;
}

function redirectWithCookies(path: string, request: NextRequest, response: NextResponse) {
  const redirection = NextResponse.redirect(new URL(path, request.url));
  response.cookies.getAll().forEach((cookie) => redirection.cookies.set(cookie));
  return redirection;
}

export const config = {
  matcher: ["/login/:path*", "/dashboard/:path*"],
};
