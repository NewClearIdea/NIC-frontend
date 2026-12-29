"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { services, toServiceError, type ServiceError, type User } from "@/lib/services";

type AuthState =
  | { status: "loading"; user: null; error: null }
  | { status: "in"; user: User; error: null }
  | { status: "out"; user: null; error: null }
  | { status: "error"; user: null; error: ServiceError };

type Auth = AuthState & {
  setUser(user: User): void;
  refresh(): Promise<void>;
  logout(): Promise<void>;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: "loading", user: null, error: null });

  const setUser = useCallback((user: User) => setState({ status: "in", user, error: null }), []);

  const refresh = useCallback(async () => {
    try {
      const user = await services.auth.getSession();
      setState(user ? { status: "in", user, error: null } : { status: "out", user: null, error: null });
    } catch (e) {
      setState({ status: "error", user: null, error: toServiceError(e) });
    }
  }, []);

  // A full page load clears any pack content still in memory
  const logout = useCallback(async () => {
    await services.auth.logout();
    window.location.assign("/");
  }, []);

  useEffect(() => {
    void refresh();
    // The back button can restore a page from before logging out
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setState({ status: "loading", user: null, error: null });
      void refresh();
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [refresh]);

  const value = useMemo(() => ({ ...state, setUser, refresh, logout }), [state, setUser, refresh, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth needs AuthProvider");
  return auth;
}
