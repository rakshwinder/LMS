"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, ArrowLeft } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Link, useRouter } from "@/i18n/navigation";
import { useAppCopy } from "@/content/useAppCopy";

export default function ForgotPasswordForm({
  initialEmail = "",
}: {
  initialEmail?: string;
}) {
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const {authCopy} = useAppCopy();
  const redirect = searchParams.get("redirect");

  const backToLoginHref =
    redirect && redirect.startsWith("/") && !redirect.startsWith("//")
      ? `/auth/login?redirect=${encodeURIComponent(redirect)}`
      : "/auth/login";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.set("email", email);
      url.searchParams.set("sent", "true");
      router.push(url.toString());
    }, 800);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center animate-fade-in">
      <Text
        as="h1"
        size="4xl"
        weight="bold"
        variant="primary"
        className="text-center tracking-tight"
      >
        {authCopy.forgotPassword.title}
      </Text>

      <Text size="sm" variant="muted" className="mt-4 max-w-sm">
        {authCopy.forgotPassword.subtitle}
      </Text>

      <form onSubmit={handleSubmit} className="mt-8 w-full max-w-md space-y-6">
        <Input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={authCopy.forgotPassword.emailPlaceholder}
          leftIcon={<Mail className="w-4 h-4" />}
          variant="default"
        />

        <Button
          type="submit"
          variant="secondary"
          size="lg"
          className="w-full"
          isLoading={loading}
        >
          {authCopy.forgotPassword.sendResetLink}
        </Button>
      </form>

      <Link
        href={backToLoginHref}
        className="mt-12 inline-flex items-center gap-2 hover:underline"
      >
        <ArrowLeft className="w-5 h-5 text-accent" />
        <Text as="span" size="md" color="primary">
          {authCopy.forgotPassword.backToLogin}
        </Text>
      </Link>
    </div>
  );
}
