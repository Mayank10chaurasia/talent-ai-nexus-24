import { useEffect, useState, type ReactNode } from "react";
import { ApiError, authApi, tokenStore } from "@/services/api";
import type { Role, User } from "@/types";
import { AuthContext, USER_KEY } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const persist = (u: User | null) => {
    setUser(u);
    if (typeof window === "undefined") return;
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_KEY);
  };

  useEffect(() => {
    const token = tokenStore.get();
    if (!token) {
      persist(null);
      setLoading(false);
      return;
    }

    const raw = localStorage.getItem(USER_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw) as User);
      } catch {
        localStorage.removeItem(USER_KEY);
      }
    }

    authApi
      .me()
      .then(({ user }) => persist(user))
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) {
          tokenStore.clear();
          persist(null);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const { token, user } = await authApi.login(email, password);
    tokenStore.set(token);
    persist(user);
    return user;
  };

  const signup = async (name: string, email: string, password: string, role: Role) => {
    const { token, user } = await authApi.signup(name, email, password, role);
    tokenStore.set(token);
    persist(user);
    return user;
  };

  const logout = () => {
    tokenStore.clear();
    persist(null);
  };

  const refresh = async () => {
    if (!tokenStore.get()) return;
    const { user } = await authApi.me();
    persist(user);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}
