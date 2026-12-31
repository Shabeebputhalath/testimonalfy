import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  getStoredToken,
  setAuthToken,
  setUnauthorizedListener,
} from '../services/apiClient';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(() =>
    Boolean(getStoredToken()),
  );

  const applySession = useCallback((nextUser, nextToken) => {
    setUser(nextUser || null);
    setToken(nextToken || null);
    setAuthToken(nextToken || null);
  }, []);

  const logout = useCallback(async () => {
    const isOwnerAccount = Boolean(user?.isOwner || user?.role === 'admin');
    if (isOwnerAccount && getStoredToken()) {
      try {
        await authService.ownerLogout();
      } catch {
        // Ignore already expired/revoked sessions and always clear local state
      }
    }
    applySession(null, null);
  }, [applySession, user]);

  useEffect(() => {
    setUnauthorizedListener(() => {
      applySession(null, null);
    });
    return () => setUnauthorizedListener(null);
  }, [applySession]);

  useEffect(() => {
    let active = true;
    const existingToken = getStoredToken();

    if (!existingToken) {
      setIsInitializing(false);
      return undefined;
    }

    async function restoreSession() {
      try {
        const response = await authService.getMe();
        if (!active) return;

        if (response?.success && response?.user?.id) {
          applySession(response.user, existingToken);
        } else {
          applySession(null, null);
        }
      } catch {
        if (active) {
          applySession(null, null);
        }
      } finally {
        if (active) {
          setIsInitializing(false);
        }
      }
    }

    restoreSession();
    return () => {
      active = false;
    };
  }, [applySession]);

  const login = useCallback(
    async (credentials) => {
      setIsLoading(true);
      try {
        const response = await authService.login(credentials);
        if (!response?.token || !response?.user?.id) {
          throw new Error('Invalid authentication response from server');
        }
        applySession(response.user, response.token);
        return response;
      } finally {
        setIsLoading(false);
      }
    },
    [applySession],
  );

  const ownerLogin = useCallback(
    async (passkey) => {
      setIsLoading(true);
      try {
        const response = await authService.ownerLogin(passkey);
        if (
          !response?.token ||
          !response?.user?.id ||
          response?.user?.role !== 'admin' ||
          !response?.user?.isOwner
        ) {
          throw new Error('Invalid owner authentication response from server');
        }
        applySession(response.user, response.token);
        return response;
      } finally {
        setIsLoading(false);
      }
    },
    [applySession],
  );

  const register = useCallback(async (payload) => {
    setIsLoading(true);
    try {
      const response = await authService.register(payload);
      return response;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const response = await authService.getMe();
    if (response?.success && response?.user?.id) {
      setUser(response.user);
      return response.user;
    }
    return null;
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isOwner: Boolean(user && token && user.role === 'admin' && user.isOwner),
      isLoading,
      isInitializing,
      login,
      ownerLogin,
      register,
      logout,
      refreshUser,
    }),
    [
      user,
      token,
      isLoading,
      isInitializing,
      login,
      ownerLogin,
      register,
      logout,
      refreshUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
