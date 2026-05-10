import 'server-only';

import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { decrypt, SESSION_COOKIE_NAME } from '@/app/lib/session';
import type { User } from '@/types';
import { isAppLocale } from '@/i18n/config';

function buildMockUser(userId: string): User {
  return {
    id: userId,
    name: 'Test User',
    email: 'test.user@example.com',
    role: 'user',
    created_at: new Date(0).toISOString(),
  };
}

export const getSession = cache(async () => {
  const cookie = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  return decrypt(cookie);
});

export const verifySession = cache(async (locale?: string) => {
  const session = await getSession();

  if (!session?.userId) {
    redirect(isAppLocale(locale) ? `/${locale}/auth/login` : '/auth/login');
  }

  return { isAuth: true, userId: session.userId };
});

export const getUser = cache(async () => {
  const session = await getSession();

  if (!session?.userId) {
    return null;
  }

  return buildMockUser(session.userId);
});
