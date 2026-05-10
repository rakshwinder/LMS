import { NextRequest } from 'next/server';
import { successResponse } from '@/utils/apiResponse';
import { getCopy } from '@/content/copy';
import { getLocaleFromRequest } from '@/i18n/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const locale = getLocaleFromRequest(req);
  const { mockTrackCases } = getCopy(locale);

  const cases = mockTrackCases[id] ?? mockTrackCases.default;

  return successResponse(
    cases,
    locale === 'es' ? 'Casos obtenidos correctamente' : 'Cases fetched successfully'
  );
}
