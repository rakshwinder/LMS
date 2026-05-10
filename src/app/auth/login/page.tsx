import { Suspense } from 'react';
import { getLocale } from 'next-intl/server';
import LoginForm from '@/components/auth/LoginForm';
import { getCopy } from '@/content/copy';
import { normalizeAppLocale } from '@/i18n/config';
import { Text } from '@/components/ui/Text';

export async function generateMetadata() {
  const locale = normalizeAppLocale(await getLocale());
  const {metadata} = getCopy(locale);

  return {title: metadata.loginTitle};
}

export default async function LoginPage() {
  const locale = normalizeAppLocale(await getLocale());
  const {common} = getCopy(locale);

  return (
    <div className="min-h-screen relative flex flex-col bg-white dark:bg-transparent transition-colors duration-200">
      {/* Logo at top center */}
      <div className="relative z-10 flex justify-center pt-10 pb-4">
        <span className="text-3xl font-bold tracking-tight text-primary">LMS</span>
      </div>

      {/* Form centered in remaining space */}
      <div className="relative z-10 flex-1 flex flex-col px-4 sm:px-6 lg:px-8 pb-12">
        <div className="my-auto w-full">
          <Suspense fallback={<Text color="secondary" className="text-center py-8">{common.loading}</Text>}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
