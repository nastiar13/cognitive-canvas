import { createContext, useState, useEffect, useCallback } from 'react';
import * as authService from '@/services/auth.service';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]           = useState(authService.getStoredUser);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]         = useState(null);

  const isAuthenticated = !!user;
  const role = user?.role ?? null;

  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const u = await authService.login(credentials);
      setUser(u);
      return u;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setIsLoading(true);
    setError(null);
    try {
      const u = await authService.register(payload);
      setUser(u);
      return u;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithGoogle = useCallback(async (googleToken) => {
    setIsLoading(true);
    setError(null);
    try {
      const u = await authService.googleAuth(googleToken);
      setUser(u);
      return u;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, isAuthenticated, isLoading, error, login, register, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
