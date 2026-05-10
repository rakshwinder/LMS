import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { normalizeAppLocale } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Lilly 360",
  description: "Lilly 360 continuing medical education platform",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = normalizeAppLocale(await getLocale());

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}
