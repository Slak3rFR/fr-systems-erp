import { useEffect, useMemo, useState } from "react";
import { AuthContext } from "./authContextDefinition.js";
import {
  loginWithEmail,
  logoutSession,
  onAuthSessionChanged,
} from "../services/authService.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthSessionChanged((sessionUser) => {
      setUser(sessionUser);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login: loginWithEmail,
      logout: logoutSession,
    }),
    [isLoading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
