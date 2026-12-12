"use client";

import { useAnnounceOnline } from "@/components/chat/presence";

// Mounted on signed-in pages: shows this user as online while the portal is open.
export function Online({ id }: { id: string }) {
  useAnnounceOnline(id);
  return null;
}
