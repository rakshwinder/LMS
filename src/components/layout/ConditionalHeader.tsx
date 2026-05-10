'use client';

import { usePathname } from '@/i18n/navigation';
import Header from './Header';

const AUTH_PATHS = ['/auth/login', '/auth/signup', '/auth/forgot-password'];

export default function ConditionalHeader() {
  const pathname = usePathname();
  const isAuthPage = AUTH_PATHS.some((p) => pathname.startsWith(p));
  if (isAuthPage) return null;
  return <Header />;
}
