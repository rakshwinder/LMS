import {getLocale} from 'next-intl/server';
import { verifySession } from '@/app/lib/dal';
import DashboardClient from '@/components/dashboard/DashboardClient';
import { getCopy } from '@/content/copy';
import { normalizeAppLocale } from '@/i18n/config';

export async function generateMetadata() {
  const locale = normalizeAppLocale(await getLocale());
  const {metadata} = getCopy(locale);

  return {title: metadata.dashboardTitle};
}

export default async function DashboardPage() {
  const locale = normalizeAppLocale(await getLocale());
  await verifySession(locale);
  return <DashboardClient />;
}
