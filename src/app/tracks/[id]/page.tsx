import TrackCasesClient from '@/components/courses/TrackCasesClient';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TrackPage({ params }: Props) {
  const { id } = await params;
  return <TrackCasesClient trackId={id} />;
}
