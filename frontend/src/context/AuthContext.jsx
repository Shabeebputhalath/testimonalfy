import { createContext, useCallback, useMemo, useState } from 'react';
import { setAuthToken } from '../services/apiClient';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const applySession = useCallback((nextUser, nextToken) => {
    setUser(nextUser || null);
    setToken(nextToken || null);
    setAuthToken(nextToken || null);
  }, []);

  const login = useCallback(
    async (credentials) => {
      setIsLoading(true);
      try {
        const response = await authService.login(credentials);
        applySession(response?.data?.user, response?.data?.token);
        return response;
      } finally {
        setIsLoading(false);
      }
    },
    [applySession]
  );

  const register = useCallback(
    async (payload) => {
      setIsLoading(true);
      try {
        const response = await authService.register(payload);
        applySession(response?.data?.user, response?.data?.token);
        return response;
      } finally {
        setIsLoading(false);
      }
    },
    [applySession]
  );

  const logout = useCallback(() => {
    applySession(null, null);
  }, [applySession]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
