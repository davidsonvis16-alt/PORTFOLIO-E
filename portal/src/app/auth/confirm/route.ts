import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

// Links we email ourselves (developer invites): ?token_hash=…&type=invite.
const query = z.object({
  token_hash: z.string().min(10).max(500),
  type: z.enum(["invite", "magiclink", "recovery", "signup", "email"]),
  next: z.string().regex(/^\/[a-z-/]*$/).optional(),
});

export async function GET(request: NextRequest) {
  const parsed = query.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  const to = (path: string) => NextResponse.redirect(new URL(path, request.url));
  if (!parsed.success) return to("/login?error=link");
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.verifyOtp({ token_hash: parsed.data.token_hash, type: parsed.data.type });
  if (error) return to("/login?error=link");
  return to(parsed.data.next ?? (parsed.data.type === "invite" || parsed.data.type === "recovery" ? "/set-password" : "/"));
}
