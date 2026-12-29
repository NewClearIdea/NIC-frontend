"use client";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { ErrorState, Loading } from "../ui/States";
import { useAuth } from "./AuthProvider";

/** Sends logged out users to log in. The backend must still check every request. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { status, error, refresh } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status !== "out") return;
    const here = window.location.pathname + window.location.search;
    router.replace(`/login?next=${encodeURIComponent(here)}`);
  }, [status, router]);

  if (status === "error") return <ErrorState error={error} onRetry={refresh} />;
  if (status !== "in") return <Loading label="Checking your account" />;
  return children;
}
