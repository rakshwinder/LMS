"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { signup } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { useAppCopy } from "@/content/useAppCopy";

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "physician",
  });
  const [state, formAction, pending] = useActionState(signup, undefined);
  const locale = useLocale();
  const {authCopy} = useAppCopy();
  const nameError = state?.errors?.name?.[0];
  const emailError = state?.errors?.email?.[0];
  const passwordError = state?.errors?.password?.[0];
  const confirmPasswordError = state?.errors?.confirmPassword?.[0];

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const field =
      name as "name" | "email" | "password" | "confirmPassword" | "role";
    setValues((prev) => ({ ...prev, [field]: value }));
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
          {authCopy.signup.title}
        </Text>
        <Text
          size="sm"
          weight="medium"
          className="mt-2 text-center"
          variant="secondary"
        >
          {authCopy.signup.subtitle}
        </Text>
      </div>

      <div className="bg-transparent">
        <form action={formAction} noValidate className="space-y-5">
          <input type="hidden" name="role" value={values.role} />
          <input type="hidden" name="locale" value={locale} />

          {state?.message && (
            <div className="p-4 bg-red-50 dark:bg-primary border border-danger dark:border-danger rounded-lg">
              <Text size="sm" variant="error">
                {state.message}
              </Text>
            </div>
          )}

          <Input
            label={authCopy.signup.fullNameLabel}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={authCopy.signup.fullNamePlaceholder}
            value={values.name}
            onChange={handleChange}
            error={nameError}
            leftIcon={<User className="w-4 h-4" />}
            variant="default"
          />

          <Input
            label={authCopy.signup.emailLabel}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={authCopy.signup.emailPlaceholder}
            value={values.email}
            onChange={handleChange}
            error={emailError}
            leftIcon={<Mail className="w-4 h-4" />}
            variant="default"
          />

          <div className="relative">
            <Input
              label={authCopy.signup.passwordLabel}
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={authCopy.signup.passwordPlaceholder}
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

          <div className="relative">
            <Input
              label={authCopy.signup.confirmPasswordLabel}
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={authCopy.signup.confirmPasswordPlaceholder}
              value={values.confirmPassword}
              onChange={handleChange}
              error={confirmPasswordError}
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

          <div className="flex items-center justify-center mt-6 mb-6 space-x-2">
            <input
              type="checkbox"
              id="terms"
              className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent cursor-pointer"
              required
            />
            <Text size="md" variant="secondary" className="cursor-pointer">
              {authCopy.signup.termsPrefix}{" "}
              <Text as="span" variant="primary" weight="bold">
                {authCopy.signup.termsOfService}
              </Text>{" "}
              {authCopy.signup.termsConnector}{" "}
              <Text as="span" variant="primary" weight="bold">
                {authCopy.signup.privacyPolicy}
              </Text>
            </Text>
          </div>

          <Button
            type="submit"
            variant="secondary"
            size="lg"
            className="w-full mt-2"
            isLoading={pending}
          >
            {authCopy.signup.submit}
          </Button>
        </form>

        <Text
          size="md"
          variant="secondary"
          className="text-left mt-6 flex items-center gap-2 justify-center"
        >
          {authCopy.signup.alreadyHaveAccount}{" "}
          <Link href="/auth/login" className="hover:underline">
            <Text as="span" variant="link">
              {authCopy.signup.signIn}
            </Text>
          </Link>
        </Text>
      </div>
    </div>
  );
}
