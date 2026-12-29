"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { toServiceError, type ServiceError } from "./services";

export type AsyncState<T> =
  | { status: "loading"; data?: undefined; error?: undefined }
  | { status: "ready"; data: T; error?: undefined }
  | { status: "error"; data?: undefined; error: ServiceError };

/** Runs `load` when `key` changes. A null key waits. Late replies to old keys are ignored. */
export function useAsync<T>(key: string | null, load: () => Promise<T>) {
  const [result, setResult] = useState<{ key: string | null; state: AsyncState<T> }>({
    key: null,
    state: { status: "loading" },
  });
  const [attempt, setAttempt] = useState(0);
  const latest = useRef(load);
  useEffect(() => {
    latest.current = load;
  });

  useEffect(() => {
    if (key === null) return;
    let live = true;
    latest.current().then(
      (data) => live && setResult({ key, state: { status: "ready", data } }),
      (e) => live && setResult({ key, state: { status: "error", error: toServiceError(e) } }),
    );
    return () => {
      live = false;
    };
  }, [key, attempt]);

  /** Pass quiet to keep the current data on screen while checking again. */
  const reload = useCallback((quiet = false) => {
    if (!quiet) setResult({ key: null, state: { status: "loading" } });
    setAttempt((n) => n + 1);
  }, []);

  const state: AsyncState<T> = key !== null && result.key === key ? result.state : { status: "loading" };
  return { ...state, reload };
}
