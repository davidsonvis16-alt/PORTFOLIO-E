import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database, Role } from "@/lib/database.types";

// Keeps the Supabase session fresh and sends people to the right place.
// Pages still check roles themselves (requireRole); this is the fast path.
const AREAS: { prefix: string; roles: Role[] }[] = [
  { prefix: "/dashboard", roles: ["client"] },
  { prefix: "/inbox", roles: ["developer", "admin"] },
  { prefix: "/admin", roles: ["admin"] },
  { prefix: "/set-password", roles: ["client", "developer", "admin"] },
];
const HOME: Record<Role, string> = { client: "/dashboard", developer: "/inbox", admin: "/admin" };
const AUTH_PAGES = ["/login", "/signup"];

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet, headers) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  const path = request.nextUrl.pathname;
  const area = AREAS.find((a) => path === a.prefix || path.startsWith(`${a.prefix}/`));

  const go = (to: string) => {
    const url = request.nextUrl.clone();
    url.pathname = to;
    url.search = "";
    const r = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => r.cookies.set(c));
    return r;
  };

  if (!userId) return area || path === "/" ? go("/login") : response;

  if (area || path === "/" || AUTH_PAGES.includes(path)) {
    const { data: me } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
    // No profile yet: let the page create it (or explain). Redirecting here
    // would bounce between /login and /dashboard forever.
    if (!me || !(me.role in HOME)) return response;
    const role = me.role;
    if (path === "/" || AUTH_PAGES.includes(path)) return go(HOME[role]);
    if (area && !area.roles.includes(role)) return go(HOME[role]);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.svg|api/|auth/|.*\\.(?:svg|png|jpg|jpeg|webp|gif)$).*)"],
};
