"use client";
import { services } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "../auth/AuthProvider";

/** Ids of the ideas the user has bought. If the lookup fails, the backend still blocks a second purchase. */
export function useOwned() {
  const { status, user } = useAuth();
  const owned = useAsync(user ? `owned:${user.id}` : null, () => services.ideas.listOwned());
  return {
    ready: status === "out" || status === "error" || (status === "in" && owned.status !== "loading"),
    has: (id: string) => !!owned.data?.some((i) => i.id === id),
  };
}
