import AssessmentClient from '@/components/courses/AssessmentClient';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AssessmentPage({ params }: Props) {
  const { id } = await params;
  return <AssessmentClient courseId={id} />;
}
