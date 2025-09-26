import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, setToken, getToken } from "@/lib/api";

export type User = { id: number; name: string; email: string; role: string };

type AuthResponse = {
  token: string;
  id: number;
  name: string;
  email: string;
  role: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  refreshMe: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = getToken();
    if (!t) {
      setLoading(false);
      return;
    }
    refreshMe().finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshMe = async () => {
    try {
      const me = await api.get<User>("/api/auth/me", true);
      setUser(me);
    } catch {
      setToken(undefined);
      setUser(null);
    }
  };

  const login = async (email: string, password: string) => {
    const res = await api.post<AuthResponse>("/api/auth/login", { email, password });
    setToken(res.token);
    setUser({ id: res.id, name: res.name, email: res.email, role: res.role });
  };

  const register = async (name: string, email: string, password: string, role: string) => {
    const res = await api.post<AuthResponse>("/api/auth/register", { name, email, password, role });
    setToken(res.token);
    setUser({ id: res.id, name: res.name, email: res.email, role: res.role });
  };

  const logout = () => {
    setToken(undefined);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout, refreshMe }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};