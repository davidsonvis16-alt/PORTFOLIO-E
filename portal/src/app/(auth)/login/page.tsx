import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error, why, uid } = await searchParams;
  return <LoginForm linkError={error === "link"} profileError={error === "profile" ? `${typeof why === "string" ? why : ""} · ${typeof uid === "string" ? uid : ""}` : null} />;
}
