import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getCurrentUser, loginUser, registerUser } from "../../../api/userService.api";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("authToken"));
  const [isLoading, setIsLoading] = useState(true);

  const clearAuth = useCallback(() => {
    localStorage.removeItem("authToken");
    setToken(null);
    setUser(null);
  }, []);

  const fetchCurrentUser = useCallback(async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
    return currentUser;
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrateUser() {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();
        if (active) setUser(currentUser);
      } catch {
        if (active) clearAuth();
      } finally {
        if (active) setIsLoading(false);
      }
    }

    hydrateUser();

    return () => {
      active = false;
    };
  }, [clearAuth, token]);

  const login = useCallback(async (email, password) => {
    const result = await loginUser(email, password);
    localStorage.setItem("authToken", result.token);
    setToken(result.token);
    return fetchCurrentUser();
  }, [fetchCurrentUser]);

  const register = useCallback(async (name, email, password) => {
    await registerUser(name, email, password);
    return login(email, password);
  }, [login]);

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  const value = useMemo(
    () => ({ user, token, isLoading, login, register, logout }),
    [user, token, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
