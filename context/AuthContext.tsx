import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  signup: (email: string, password: string, fullName: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  /** Update user in state from API user (e.g. after PATCH /api/auth/me) without refetching; avoids logout if cookie is not sent on next request. */
  setUserFromApi: (apiUser: { full_name: string; email: string; last_name?: string | null; phone?: string | null; address?: string | null; role: string }) => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapApiUser(apiUser: {
  id: number;
  email: string;
  full_name: string;
  role: string;
  last_name?: string | null;
  phone?: string | null;
  address?: string | null;
}): User {
  const roleMap: Record<string, 'admin' | 'customer' | 'merchant'> = {
    admin: 'admin',
    merchant: 'merchant',
    user: 'customer',
  };
  return {
    email: apiUser.email,
    name: apiUser.full_name,
    last_name: apiUser.last_name ?? null,
    phone: apiUser.phone ?? null,
    address: apiUser.address ?? null,
    role: roleMap[apiUser.role] ?? 'customer',
  };
}

interface AuthProviderProps {
  children?: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMe = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(mapApiUser(data.user));
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        const u = mapApiUser(data.user);
        setUser(u);
        return { success: true, user: u };
      }
      return { success: false, error: data.error || 'Login failed' };
    } catch {
      return { success: false, error: 'Network error' };
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, fullName: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password, fullName }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        const u = mapApiUser(data.user);
        setUser(u);
        return { success: true, user: u };
      }
      return { success: false, error: data.error || 'Signup failed' };
    } catch {
      return { success: false, error: 'Network error' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } finally {
      setUser(null);
    }
  }, []);

  const setUserFromApi = useCallback((apiUser: { full_name: string; email: string; last_name?: string | null; phone?: string | null; address?: string | null; role: string }) => {
    setUser(mapApiUser({ ...apiUser, id: 0 }));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        refreshUser: loadMe,
        setUserFromApi,
        isAuthenticated: !!user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
