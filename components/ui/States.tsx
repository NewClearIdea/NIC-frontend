"use client";
import { useEffect, type ReactNode } from "react";
import type { ServiceError } from "@/lib/services";
import { useAuth } from "../auth/AuthProvider";
import { buttonClass } from "./Button";

export function Loading({ label = "Loading", rows = 3, className = "space-y-4" }: { label?: string; rows?: number; className?: string }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-36 rounded-2xl border border-line bg-surface motion-safe:animate-pulse" />
      ))}
    </div>
  );
}

function Panel({ title, children, action, level: Heading = "h2" }: { title: string; children?: ReactNode; action?: ReactNode; level?: "h1" | "h2" }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
      <Heading className="text-lg font-semibold">{title}</Heading>
      {children && <div className="mt-2 max-w-xl text-mute">{children}</div>}
      {action && <div className="mt-6 flex flex-wrap gap-3">{action}</div>}
    </div>
  );
}

export const EmptyState = Panel;

export function ErrorState({ error, onRetry }: { error: ServiceError; onRetry: () => void }) {
  const { refresh } = useAuth();

  // The session has ended, so let the page guard send the user to log in
  useEffect(() => {
    if (error.code === "UNAUTHENTICATED") refresh();
  }, [error, refresh]);

  return (
    <div role="alert">
      <Panel
        title="This did not load"
        action={
          <button type="button" onClick={onRetry} className={buttonClass()}>
            Try again
          </button>
        }
      >
        {error.message}
      </Panel>
    </div>
  );
}
