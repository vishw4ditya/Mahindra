import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem("mz_admin");
    return stored ? JSON.parse(stored) : null;
  });

  async function login(username, password) {
    const res = await api.post("/auth/login", { username, password });
    localStorage.setItem("mz_admin_token", res.data.token);
    localStorage.setItem("mz_admin", JSON.stringify(res.data.admin));
    setAdmin(res.data.admin);
    return res.data.admin;
  }

  function logout() {
    localStorage.removeItem("mz_admin_token");
    localStorage.removeItem("mz_admin");
    setAdmin(null);
  }

  return (
    <AuthContext.Provider value={{ admin, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
