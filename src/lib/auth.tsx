import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "admin" | "tester" | "client";
export interface User {
  email: string;
  name: string;
  role: Role;
}

const AuthCtx = createContext<{
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}>({ user: null, login: async () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem("srs-user") : null;
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login = async (email: string, _password: string) => {
    const role: Role = email.includes("client") ? "client" : email.includes("admin") ? "admin" : "tester";
    const u: User = { email, name: email.split("@")[0].replace(/\./g, " "), role };
    localStorage.setItem("srs-user", JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem("srs-user");
    setUser(null);
  };

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
