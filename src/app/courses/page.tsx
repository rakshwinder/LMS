import { getLocale } from "next-intl/server";
import { verifySession } from "@/app/lib/dal";
import CoursesClient from "@/components/courses/CoursesClient";
import { getCopy } from "@/content/copy";
import { normalizeAppLocale } from "@/i18n/config";

export async function generateMetadata() {
  const locale = normalizeAppLocale(await getLocale());
  const { metadata } = getCopy(locale);

  return { title: metadata.coursesTitle };
}

export default async function CoursesPage() {
  const locale = normalizeAppLocale(await getLocale());
  await verifySession(locale);

  return <CoursesClient />;
}
