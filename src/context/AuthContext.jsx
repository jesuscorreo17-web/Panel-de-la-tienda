// context/AuthContext.jsx
// Maneja globalmente: usuario autenticado, token de acceso, login y logout.
// Cualquier componente puede consultar el estado de autenticación sin
// recibir esta información mediante props (evita el "prop drilling").

import { createContext, useContext, useEffect, useState } from "react";
import { login as loginRequest } from "../services/authService";

const AuthContext = createContext(null);

const STORAGE_KEY = "shoppanel_session";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  // loadingSession evita parpadeos: mientras se lee localStorage al montar
  // la app, no queremos redirigir de una vez al login.
  const [loadingSession, setLoadingSession] = useState(true);

  // Al montar la aplicación, recuperamos la sesión guardada (si existe).
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser(parsed.user);
        setAccessToken(parsed.accessToken);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoadingSession(false);
  }, []);

  async function login(username, password) {
    const data = await loginRequest(username, password);
    setUser(data.user);
    setAccessToken(data.accessToken);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user: data.user, accessToken: data.accessToken })
    );
    return data.user;
  }

  function logout() {
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  const value = {
    user,
    accessToken,
    isAuthenticated: Boolean(user),
    loadingSession,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook de conveniencia: permite usar `const { user } = useAuth()` en
// cualquier componente descendiente, en vez de importar el Context directo.
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un <AuthProvider>");
  }
  return context;
}
