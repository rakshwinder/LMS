'use client';

import { Card, Text } from '@/components/ui';
import { Calendar } from 'lucide-react';
import { dashboardCopyEs } from '@/content/uiCopy.es';

interface UpcomingCourse {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
}

interface UpcomingCoursesProps {
  courses?: UpcomingCourse[];
}

const defaultCourses: UpcomingCourse[] = [
  {
    id: 'upcoming-1',
    title: dashboardCopyEs.upcoming.items[0].title,
    category: dashboardCopyEs.upcoming.items[0].category,
    thumbnail: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=100',
  },
  {
    id: 'upcoming-2',
    title: dashboardCopyEs.upcoming.items[1].title,
    category: dashboardCopyEs.upcoming.items[1].category,
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=100',
  },
  {
    id: 'upcoming-3',
    title: dashboardCopyEs.upcoming.items[2].title,
    category: dashboardCopyEs.upcoming.items[2].category,
    thumbnail: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=100',
  },
];

export default function UpcomingCourses({ courses = defaultCourses }: UpcomingCoursesProps) {
  return (
    <div className="mt-5">
      {/* Header row */}
      <div className="flex items-center justify-between mb-3 px-0.5">
        <Text as="h2" size="md" weight="bold">
          {dashboardCopyEs.upcoming.heading}
        </Text>
        <Text as="span" size="xs" weight="semibold" variant="muted" className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {courses.length} {dashboardCopyEs.upcoming.scheduledSuffix}
        </Text>
      </div>

      <Card className="bg-card border border-border shadow-sm rounded-2xl p-0 overflow-hidden">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted/60 transition-colors duration-150 group"
            >
              {/* Thumbnail */}
              <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-muted shadow-sm">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Text as="h4" size="sm" weight="semibold" className="truncate leading-snug">
                  {course.title}
                </Text>
                <Text size="xs" variant="muted" className="mt-0.5">
                  {course.category}
                </Text>
              </div>

              {/* Coming Soon badge */}
              <Text as="span" size="xs" weight="semibold" color="secondary" className="border border-border rounded-full px-3 py-1 whitespace-nowrap flex-shrink-0 bg-gray-50 dark:bg-gray-800">
                {dashboardCopyEs.upcoming.comingSoon}
              </Text>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
