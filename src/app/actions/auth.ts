'use server';

import { redirect } from 'next/navigation';
import type { AuthActionState } from '@/app/lib/definitions';
import {
  getLoginFormSchema,
  getSignupFormSchema,
} from '@/app/lib/definitions';
import { createSession, deleteSession } from '@/app/lib/session';
import { getCopy } from '@/content/copy';
import { normalizeAppLocale } from '@/i18n/config';

function getSafeRedirectPath(
  redirectTo: FormDataEntryValue | string | null | undefined,
  fallback = '/dashboard'
) {
  const value = typeof redirectTo === 'string' ? redirectTo : '';
  return value.startsWith('/') && !value.startsWith('//') ? value : fallback;
}

function getDashboardPath(
  localeInput: FormDataEntryValue | string | null | undefined
) {
  const locale = normalizeAppLocale(
    typeof localeInput === 'string' ? localeInput : null
  );

  return `/${locale}/dashboard`;
}

function getFormCopy(localeInput: FormDataEntryValue | string | null | undefined) {
  return getCopy(
    typeof localeInput === 'string' ? localeInput : null
  ).authCopy;
}

export async function login(
  _state: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawLocale = formData.get('locale');
  const localeInput = typeof rawLocale === 'string' ? rawLocale : null;
  const formCopy = getFormCopy(localeInput);
  const validatedFields = getLoginFormSchema(localeInput).safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: formCopy.errors.fixHighlightedFields,
    };
  }

  const user = {
    id: '123456',
    name: 'Test User',
    email: validatedFields.data.email,
    role: 'user',
  };

  await createSession(user.id);
  redirect(
    getSafeRedirectPath(
      formData.get('redirectTo'),
      getDashboardPath(localeInput)
    )
  );
}

export async function signup(
  _state: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawLocale = formData.get('locale');
  const localeInput = typeof rawLocale === 'string' ? rawLocale : null;
  const formCopy = getFormCopy(localeInput);
  const validatedFields = getSignupFormSchema(localeInput).safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
    role: formData.get('role'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: formCopy.errors.fixHighlightedFields,
    };
  }

  const user = {
    id: '123456',
    name: validatedFields.data.name,
    email: validatedFields.data.email,
    role: validatedFields.data.role ?? 'physician',
  };

  await createSession(user.id);
  redirect(getDashboardPath(localeInput));
}

export async function logout() {
  await deleteSession();
  redirect('/auth/login');
}
