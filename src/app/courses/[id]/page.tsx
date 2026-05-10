import CourseDetailClient from '@/components/courses/CourseDetailClient';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  return <CourseDetailClient courseId={id} />;
}
