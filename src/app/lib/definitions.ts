import type { JWTPayload } from 'jose';
import { z } from 'zod';
import { getCopy } from '@/content/copy';

export function getLoginFormSchema(locale?: string | null) {
  const { authCopy } = getCopy(locale);

  return z.object({
    email: z
      .string()
      .trim()
      .min(1, authCopy.errors.emailRequired)
      .email(authCopy.errors.invalidEmail),
    password: z.string().min(1, authCopy.errors.passwordRequired),
  });
}

export function getSignupFormSchema(locale?: string | null) {
  const { authCopy } = getCopy(locale);

  return z
    .object({
      name: z
        .string()
        .trim()
        .min(2, authCopy.errors.nameMinLength),
      email: z
        .string()
        .trim()
        .min(1, authCopy.errors.emailRequired)
        .email(authCopy.errors.invalidEmail),
      password: z.string().min(8, authCopy.errors.passwordMinLength),
      confirmPassword: z
        .string()
        .min(1, authCopy.errors.confirmPasswordRequired),
      role: z.string().optional(),
    })
    .superRefine(({ password, confirmPassword }, ctx) => {
      if (password !== confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: authCopy.errors.passwordsDoNotMatch,
          path: ['confirmPassword'],
        });
      }
    });
}

export const LoginFormSchema = getLoginFormSchema('es');
export const SignupFormSchema = getSignupFormSchema('es');

export interface SessionPayload extends JWTPayload {
  userId: string;
  expiresAt: string;
}

export type AuthActionState =
  | {
    errors?: {
      name?: string[];
      email?: string[];
      password?: string[];
      confirmPassword?: string[];
      role?: string[];
    };
    message?: string;
  }
  | undefined;
