import { createContext, useContext, useMemo, useState } from 'react';
import { ApiError, apiRequest, cookieJar } from '@/src/api/client';

export type SessionUser = {
  id: string;
  email: string;
  role: 'user' | 'pitch_owner' | 'facilitator' | 'admin';
  name?: string;
};

type SessionContextValue = {
  user: SessionUser | null;
  isRestoring: boolean;
  unauthorized: boolean;
  restoreSession: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (payload: { email: string; password: string; name: string }) => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  const restoreSession = async () => {
    try {
      const response = await apiRequest<{ user: SessionUser | null }>({ path: '/api/auth/session' });
      setUser(response.user ?? null);
      setUnauthorized(false);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setUser(null);
        setUnauthorized(true);
      }
    } finally {
      setIsRestoring(false);
    }
  };

  const signIn: SessionContextValue['signIn'] = async (email, password) => {
    const response = await apiRequest<{ user: SessionUser }>({
      path: '/api/auth/sign-in',
      method: 'POST',
      body: { email, password },
    });
    setUser(response.user ?? null);
    setUnauthorized(false);
  };

  const signUp: SessionContextValue['signUp'] = async (payload) => {
    const response = await apiRequest<{ user: SessionUser }>({
      path: '/api/auth/sign-up',
      method: 'POST',
      body: payload,
    });
    setUser(response.user ?? null);
    setUnauthorized(false);
  };

  const requestPasswordReset: SessionContextValue['requestPasswordReset'] = async (email) => {
    await apiRequest({ path: '/api/auth/reset-password', method: 'POST', body: { email } });
  };

  const logout: SessionContextValue['logout'] = async () => {
    await apiRequest({ path: '/api/auth/logout', method: 'POST' });
    cookieJar.clear();
    setUser(null);
  };

  const value = useMemo<SessionContextValue>(
    () => ({ user, isRestoring, unauthorized, restoreSession, signIn, signUp, requestPasswordReset, logout }),
    [user, isRestoring, unauthorized],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}
