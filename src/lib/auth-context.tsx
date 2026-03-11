"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface MockUser {
  name: string;
  email: string;
  avatar: string;
  joinDate: string;
}

interface AuthState {
  isLoggedIn: boolean;
  user: MockUser | null;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const MOCK_USER: MockUser = {
  name: "김여행",
  email: "travel@citytrip.com",
  avatar: "KY",
  joinDate: "2025.06.15",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    user: null,
  });

  const login = useCallback((_email: string, _password: string) => {
    setAuthState({ isLoggedIn: true, user: MOCK_USER });
  }, []);

  const logout = useCallback(() => {
    setAuthState({ isLoggedIn: false, user: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
