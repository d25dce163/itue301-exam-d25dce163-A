import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const KEY = 'swiftparcel-session';
const EMPTY = { customer: null, token: null, role: null };

// Global auth state: { customer, token, role } + login() / logout().
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(KEY)) || EMPTY; } catch { return EMPTY; }
  });

  const login = (customer, token) => {
    const next = { customer, token, role: customer.role };
    setAuth(next);
    sessionStorage.setItem(KEY, JSON.stringify(next));
  };
  const logout = () => {
    setAuth(EMPTY);
    sessionStorage.removeItem(KEY);
  };

  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
