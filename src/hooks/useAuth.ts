import { useState } from 'react';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: 'user' | 'admin';
}

interface Session {
  user: AuthUser;
  token: string;
}

const STORAGE_KEY = 'melodymart-auth';

// Check the expiry time stored inside the JWT
const isExpired = (token: string) => {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(part));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

// Remove the saved login from both storages
const clearSession = () => {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
};

// Load a saved login, if it is still valid
const loadSession = (): Session | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const session: Session = JSON.parse(saved);
    if (!session.user || isExpired(session.token)) {
      clearSession();
      return null;
    }
    return session;
  } catch {
    return null;
  }
};

const useAuth = () => {
  const [session, setSession] = useState<Session | null>(loadSession);

  // "Remember Me" keeps the login after the browser is closed
  const login = (user: AuthUser, token: string, remember: boolean) => {
    clearSession();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
    setSession({ user, token });
  };

  const logout = () => {
    clearSession();
    setSession(null);
  };

  return { user: session?.user ?? null, token: session?.token ?? null, login, logout };
};

export type AuthApi = ReturnType<typeof useAuth>;

export default useAuth;
