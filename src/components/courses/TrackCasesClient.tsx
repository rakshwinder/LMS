'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import HorizontalCourseList from '@/components/dashboard/HorizontalCourseList';
import { SkeletonCard, Text } from '@/components/ui';
import { useAppCopy } from '@/content/useAppCopy';

interface CaseData {
  id: string;
  title: string;
  level: string;
  thumbnail: string;
}

export default function TrackCasesClient({ trackId }: { trackId: string }) {
  const router = useRouter();
  const locale = useLocale();
  const {common, trackCasesCopy} = useAppCopy();
  const [cases, setCases] = useState<CaseData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCases() {
      try {
        const res = await fetch(`/api/tracks/${trackId}/cases?locale=${locale}`);
        const json = await res.json();
        if (json.success) setCases(json.data ?? []);
      } catch {
        // graceful fallback
      } finally {
        setLoading(false);
      }
    }
    void fetchCases();
  }, [locale, trackId]);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-10">
        {/* Back link */}
        <button
          onClick={() => router.push('/dashboard')}
          className="flex items-center gap-2 text-muted-foreground hover:text-gray-800 dark:hover:text-gray-100 transition-colors mb-6 text-sm font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <Text as="span" size="inherit" weight="inherit" color="primary">{common.backToDashboard}</Text>
        </button>

        {/* Page heading */}
        <div className="mb-5">
          <Text as="h1" size="4xl" weight="bold" className="mb-1 leading-tight">
            {trackCasesCopy.title}
          </Text>
          <Text size="sm" variant="secondary">
            {trackCasesCopy.subtitle}
          </Text>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 w-full mt-8">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : cases.length > 0 ? (
          <div className="-mt-4">
            {/* Use negative margin to offset HorizontalCourseList's mt-8 since we don't have a title */}
            <HorizontalCourseList title="" courses={cases} layout="grid" />
          </div>
        ) : (
          <div className="text-center py-16">
            <Text size="lg" variant="secondary">{trackCasesCopy.noCasesFound}</Text>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
