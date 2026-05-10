'use client';

import { useState } from 'react';
import { useRouter } from '@/i18n/navigation';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface UseAuthReturn {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  logout: () => Promise<void>;
  /** Returns headers object with Authorization for API calls */
  authHeaders: () => Record<string, string>;
}

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const [user] = useState<AuthUser | null>(null);
  const [token] = useState<string | null>(null);

  async function logout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // proceed regardless
    }
    router.push('/auth/login');
  }

  function authHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  return {
    user,
    token,
    isAuthenticated: !!token && !!user,
    logout,
    authHeaders,
  };
}
