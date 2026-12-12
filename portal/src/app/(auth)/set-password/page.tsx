import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";
import { SetPasswordForm } from "./SetPasswordForm";

export const metadata: Metadata = { title: "Choose a password" };

export default async function SetPasswordPage() {
  const me = await requireRole("client", "developer", "admin");
  return <SetPasswordForm name={me.full_name} />;
}
