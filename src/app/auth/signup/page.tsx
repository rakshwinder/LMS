import { getLocale } from 'next-intl/server';
import SignupForm from '@/components/auth/SignupForm';
import { getCopy } from '@/content/copy';
import { normalizeAppLocale } from '@/i18n/config';

export async function generateMetadata() {
  const locale = normalizeAppLocale(await getLocale());
  const {metadata} = getCopy(locale);

  return {title: metadata.signupTitle};
}

export default function SignupPage() {
  return (
    <div className="min-h-screen relative flex flex-col bg-white dark:bg-transparent transition-colors duration-200">
      {/* Logo at top center */}
      <div className="relative z-10 flex justify-center pt-10 pb-4">
        <span className="text-3xl font-bold tracking-tight text-primary">LMS</span>
      </div>

      {/* Form centered in remaining space */}
      <div className="relative z-10 flex-1 flex flex-col px-4 sm:px-6 lg:px-8 pb-12">
        <div className="my-auto w-full">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
