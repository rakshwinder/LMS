import { getLocale } from "next-intl/server";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Text } from "@/components/ui/Text";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import { getCopy } from "@/content/copy";
import { normalizeAppLocale } from "@/i18n/config";

export async function generateMetadata() {
  const locale = normalizeAppLocale(await getLocale());
  const {metadata} = getCopy(locale);

  return {title: metadata.forgotPasswordTitle};
}

type ForgotPasswordPageProps = {
  searchParams: Promise<{
    email?: string | string[];
    redirect?: string | string[];
    sent?: string | string[];
  }>;
};

function maskEmailAddress(
  email: string | string[] | undefined,
  fallbackEmail: string
) {
  const normalizedEmail = Array.isArray(email) ? email[0] : email;

  if (!normalizedEmail) {
    return fallbackEmail;
  }

  const [localPart, domain] = normalizedEmail.trim().split("@");

  if (!localPart || !domain) {
    return fallbackEmail;
  }

  const visibleLocalPart = localPart.slice(0, Math.min(4, localPart.length));

  return `${visibleLocalPart}${"*".repeat(6)}@${domain}`;
}

function getSafeRedirect(redirect?: string | string[]) {
  const normalizedRedirect = Array.isArray(redirect) ? redirect[0] : redirect;

  if (
    normalizedRedirect &&
    normalizedRedirect.startsWith("/") &&
    !normalizedRedirect.startsWith("//")
  ) {
    return normalizedRedirect;
  }

  return "/auth/login";
}

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const locale = normalizeAppLocale(await getLocale());
  const {authCopy} = getCopy(locale);
  const { email, redirect, sent } = await searchParams;
  const isSent = sent === "true" || sent?.[0] === "true";
  const maskedEmail = maskEmailAddress(
    email,
    authCopy.forgotPassword.fallbackEmail
  );
  const backToLoginHref =
    getSafeRedirect(redirect) === "/auth/login"
      ? "/auth/login"
      : `/auth/login?redirect=${encodeURIComponent(getSafeRedirect(redirect))}`;

  return (
    <div className="min-h-screen relative flex flex-col bg-white dark:bg-transparent transition-colors duration-200">

      <div className="relative z-10 flex justify-center pt-10 pb-4">
        <span className="text-3xl font-bold tracking-tight text-primary">LMS</span>
      </div>

      <div className="relative z-10 flex-1 flex flex-col px-4 sm:px-6 lg:px-8 pb-12">
        {isSent ? (
          <div className="my-auto w-full max-w-2xl mx-auto flex flex-col items-center text-center animate-fade-in">
            <Text
              as="h1"
              size="4xl"
              weight="bold"
              variant="primary"
              className="text-center tracking-tight "
            >
              {authCopy.forgotPassword.title}
            </Text>

            <div className="mt-8 space-y-2">
              <Text size="lg" variant="primary">
                {authCopy.forgotPassword.successIntro}
              </Text>
              <div>
                <Text size="lg" color="primary">
                  {maskedEmail}
                </Text>
              </div>
              <Text size="lg" variant="primary">
                {authCopy.forgotPassword.successOutro}
              </Text>
            </div>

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
        ) : (
          <div className="my-auto w-full">
            <ForgotPasswordForm
              initialEmail={Array.isArray(email) ? email[0] : email || ""}
            />
          </div>
        )}
      </div>
    </div>
  );
}
