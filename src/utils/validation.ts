import { FormError } from '@/types';
import { authCopyEs } from '@/content/uiCopy.es';

// ─── Validators ─────────────────────────────────────────────────────────────────

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

export function validateName(name: string): boolean {
  return name.trim().length >= 2;
}

// ─── Form-level Validators ───────────────────────────────────────────────────────

export function validateLoginForm(email: string, password: string): FormError[] {
  const errors: FormError[] = [];

  if (!email.trim()) {
    errors.push({ field: 'email', message: authCopyEs.errors.emailRequired });
  } else if (!validateEmail(email)) {
    errors.push({ field: 'email', message: authCopyEs.errors.invalidEmail });
  }

  if (!password) {
    errors.push({
      field: 'password',
      message: authCopyEs.errors.passwordRequired,
    });
  }

  return errors;
}

export function validateSignupForm(name: string, email: string, password: string, confirmPassword?: string): FormError[] {
  const errors: FormError[] = [];

  if (!name.trim()) {
    errors.push({
      field: 'name',
      message: authCopyEs.errors.fullNameRequired,
    });
  } else if (!validateName(name)) {
    errors.push({ field: 'name', message: authCopyEs.errors.nameMinLength });
  }

  if (!email.trim()) {
    errors.push({ field: 'email', message: authCopyEs.errors.emailRequired });
  } else if (!validateEmail(email)) {
    errors.push({ field: 'email', message: authCopyEs.errors.invalidEmail });
  }

  if (!password) {
    errors.push({
      field: 'password',
      message: authCopyEs.errors.passwordRequired,
    });
  } else if (!validatePassword(password)) {
    errors.push({
      field: 'password',
      message: authCopyEs.errors.passwordMinLength,
    });
  }

  if (confirmPassword !== undefined) {
    if (!confirmPassword) {
      errors.push({
        field: 'confirmPassword',
        message: authCopyEs.errors.confirmPasswordRequired,
      });
    } else if (confirmPassword !== password) {
      errors.push({
        field: 'confirmPassword',
        message: authCopyEs.errors.passwordsDoNotMatch,
      });
    }
  }

  return errors;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────────

export function getFieldError(errors: FormError[], field: string): string | undefined {
  return errors.find((e) => e.field === field)?.message;
}
