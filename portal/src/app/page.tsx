import { redirect } from "next/navigation";
import { currentProfile, HOME } from "@/lib/auth";

export default async function Root() {
  const me = await currentProfile();
  redirect(me ? HOME[me.role] : "/login");
}
