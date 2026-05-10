'use client';

import { useRouter } from '@/i18n/navigation';
import { Card, Text } from '@/components/ui';
import { Button } from '../ui/Button';
import { useAppCopy } from '@/content/useAppCopy';

interface Course {
  id: string;
  title: string;
  level: string;
  thumbnail: string;
}

interface HorizontalCourseListProps {
  title?: string;
  courses: Course[];
  layout?: 'scroll' | 'grid';
}

export default function HorizontalCourseList({ title, courses, layout = 'scroll' }: HorizontalCourseListProps) {
  const router = useRouter();
  const {trackCasesCopy} = useAppCopy();
  const resolvedTitle = title ?? trackCasesCopy.nextUpTitle;

  if (!courses || courses.length === 0) return null;

  return (
    <div className=" mt-8 mb-5">
      {resolvedTitle && (
        <Text as="h2" size="xl" weight="bold" className="mb-4 px-1">
          {resolvedTitle}
        </Text>
      )}

      {/* Container switches between grid and horizontal scroll */}
      <div className={layout === 'grid'
        ? "grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 w-full"
        : "flex overflow-x-auto gap-5 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      }>
        {courses.map((course) => (
          <Card
            key={course.id}
            className={layout === 'grid'
              ? "flex flex-col p-4 !rounded-3xl border border-gray-100 shadow-sm w-full"
              : "flex-shrink-0 w-[260px] sm:w-[280px] snap-start flex flex-col p-4 !rounded-3xl border border-gray-100 shadow-sm"
            }
          >
            {/* Thumbnail */}
            <div className={`w-full ${layout === 'grid' ? 'h-[180px] sm:h-[220px]' : 'h-[150px]'} rounded-2xl overflow-hidden mb-4 relative bg-muted`}>
              <img
                src={course.thumbnail}
                alt={course.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow">
              <Text as="h3" size="md" weight="bold" className="leading-tight mb-1 line-clamp-2">
                {course.title}
              </Text>
              <Text size="xs" weight="semibold" variant="muted" className="uppercase tracking-wide mb-4">
                {course.level}
              </Text>
            </div>

            {/* Button */}
            <div className="mt-auto pt-2 text-center">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => router.push(`/courses/${course.id}`)}
              >
                {trackCasesCopy.startCase}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
