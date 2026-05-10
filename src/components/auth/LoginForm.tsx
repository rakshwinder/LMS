"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { login } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { useAppCopy } from "@/content/useAppCopy";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({ email: "", password: "" });
  const [state, formAction, pending] = useActionState(login, undefined);
  const router = useRouter();
  const locale = useLocale();
  const searchParams = useSearchParams();
  const { authCopy } = useAppCopy();
  const redirectTo = searchParams.get("redirect") ?? "";
  const emailError = state?.errors?.email?.[0];
  const passwordError = state?.errors?.password?.[0];

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const field = name as "email" | "password";
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleForgotPasswordClick = () => {
    const email = values.email.trim();
    const params = new URLSearchParams();

    if (email) {
      params.set("email", email);
    }

    if (
      redirectTo &&
      redirectTo.startsWith("/") &&
      !redirectTo.startsWith("//")
    ) {
      params.set("redirect", redirectTo);
    }

    const queryString = params.toString();
    const target = queryString
      ? `/auth/forgot-password?${queryString}`
      : "/auth/forgot-password";

    router.push(target);
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col">
      <div className="flex flex-col items-center mb-8">
        <Text
          as="h1"
          size="3xl"
          weight="bold"
          variant="primary"
          className="text-center"
        >
          {authCopy.login.title}
        </Text>
        <Text
          size="sm"
          weight="medium"
          className="mt-2 text-center"
          variant="secondary"
        >
          {authCopy.login.subtitle}
        </Text>
      </div>

      <div className="bg-transparent">
        <form action={formAction} noValidate className="space-y-5">
          <input type="hidden" name="redirectTo" value={redirectTo} />
          <input type="hidden" name="locale" value={locale} />

          {state?.message && (
            <div className="p-4 bg-red dark:bg-primary border border-danger dark:border-danger rounded-lg">
              <Text size="sm" variant="critical">
                {state.message}
              </Text>
            </div>
          )}

          <Input
            label={authCopy.login.emailLabel}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={authCopy.login.emailPlaceholder}
            value={values.email}
            onChange={handleChange}
            error={emailError}
            leftIcon={<Mail className="w-4 h-4" />}
            variant="default"
          />

          <div className="relative">
            <Input
              label={authCopy.login.passwordLabel}
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={authCopy.login.passwordPlaceholder}
              value={values.password}
              onChange={handleChange}
              error={passwordError}
              leftIcon={<Lock className="w-4 h-4" />}
              variant="default"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-9 text-gray-400 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="flex items-center justify-end">
            <a
              onClick={handleForgotPasswordClick}
              className="hover:underline cursor-pointer"
            >
              <Text as="span" variant="link">
                {authCopy.login.forgotPassword}
              </Text>
            </a>
          </div>

          <Button
            type="submit"
            variant="secondary"
            size="lg"
            className="w-full"
            isLoading={pending}
          >
            {authCopy.login.submit}
          </Button>
        </form>

        <Text
          size="md"
          variant="secondary"
          className="text-left mt-6 flex items-center gap-2 justify-center"
        >
          {authCopy.login.noAccount}{" "}
          <Link href="/auth/signup" className="hover:underline">
            <Text as="span" variant="link">
              {authCopy.login.signUp}
            </Text>
          </Link>
        </Text>
      </div>
    </div>
  );
}
