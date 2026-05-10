import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import ConditionalHeader from "@/components/layout/ConditionalHeader";
import ToastProvider from "@/components/layout/ToastProvider";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem={false}
        disableTransitionOnChange
      >
        <div className="min-h-screen bg-white dark:bg-transparent transition-colors duration-200 relative">
          {/* Dark Mode Background handled via css or transparent */}

          <ConditionalHeader />
          <main>{children}</main>
          <ToastProvider />
        </div>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
