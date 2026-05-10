import { getLocale } from "next-intl/server";
import { verifySession } from "@/app/lib/dal";
import AssessmentsListClient from "@/components/assessments/AssessmentsListClient";
import { getCopy } from "@/content/copy";
import { normalizeAppLocale } from "@/i18n/config";

export async function generateMetadata() {
  const locale = normalizeAppLocale(await getLocale());
  const { metadata } = getCopy(locale);

  return { title: metadata.coursesTitle + " - Assessments" };
}

export default async function AssessmentsPage() {
  const locale = normalizeAppLocale(await getLocale());
  await verifySession(locale);

  return <AssessmentsListClient />;
}
