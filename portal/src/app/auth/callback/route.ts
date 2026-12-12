import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

// Magic links and email confirmations land here with ?code=… (PKCE).
const query = z.object({ code: z.string().min(10).max(500), next: z.string().regex(/^\/[a-z-/]*$/).optional() });

export async function GET(request: NextRequest) {
  const parsed = query.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  const to = (path: string) => NextResponse.redirect(new URL(path, request.url));
  if (!parsed.success) return to("/login?error=link");
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.exchangeCodeForSession(parsed.data.code);
  return to(error ? "/login?error=link" : parsed.data.next ?? "/");
}
