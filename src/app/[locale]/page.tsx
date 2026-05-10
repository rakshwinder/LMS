import {redirect} from "next/navigation";
import {getSession} from "@/app/lib/dal";
import {normalizeAppLocale} from "@/i18n/config";

export default async function LocaleRootPage({
  params,
}: PageProps<"/[locale]">) {
  const {locale} = await params;
  const currentLocale = normalizeAppLocale(locale);
  const session = await getSession();

  redirect(
    session?.userId
      ? `/${currentLocale}/dashboard`
      : `/${currentLocale}/auth/login`
  );
}
