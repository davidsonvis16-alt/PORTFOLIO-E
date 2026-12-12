"use server";

import { redirect } from "next/navigation";
import { HOME } from "@/lib/auth";
import { publicEnv } from "@/lib/env";
import { fieldErrors, magicLinkSchema, setPasswordSchema, signInSchema, signUpSchema, type FormState } from "@/lib/schemas";
import { supabaseServer } from "@/lib/supabase/server";

const form = (fd: FormData) => Object.fromEntries(fd.entries());

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = signInSchema.safeParse(form(fd));
  if (!parsed.success) return fieldErrors(parsed.error);
  const supabase = await supabaseServer();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "That email and password don't match." };
  const { data: me } = await supabase.from("profiles").select("role").eq("id", data.user.id).single();
  redirect(HOME[me?.role ?? "client"]);
}

export async function sendMagicLink(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = magicLinkSchema.safeParse(form(fd));
  if (!parsed.success) return fieldErrors(parsed.error);
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: { shouldCreateUser: false, emailRedirectTo: `${publicEnv.NEXT_PUBLIC_SITE_URL}/auth/callback` },
  });
  if (error) return { error: "We couldn't send the link. Try again in a minute." };
  return { ok: `Check ${parsed.data.email} for your sign-in link.` };
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = signUpSchema.safeParse(form(fd));
  if (!parsed.success) return fieldErrors(parsed.error);
  const { email, password, full_name, company_name } = parsed.data;
  const supabase = await supabaseServer();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name, company_name, business: company_name },
      emailRedirectTo: `${publicEnv.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });
  if (error) return { error: error.message };
  if (!data.session) return { ok: `Almost there — confirm your email from the link we sent to ${email}.` };
  redirect("/dashboard");
}

export async function setPassword(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = setPasswordSchema.safeParse(form(fd));
  if (!parsed.success) return fieldErrors(parsed.error);
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { error: error.message };
  const { data } = await supabase.auth.getClaims();
  const { data: me } = await supabase.from("profiles").select("role").eq("id", data?.claims?.sub ?? "").single();
  redirect(HOME[me?.role ?? "client"]);
}

export async function signOut() {
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  redirect("/login");
}
