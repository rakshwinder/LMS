import { NextRequest } from 'next/server';
import { successResponse } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import { getCopy } from '@/content/copy';
import { getLocaleFromRequest } from '@/i18n/server';

// ─── GET /api/courses/[id]/assessment ────────────────────────────────────────

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const start = Date.now();
  const locale = getLocaleFromRequest(req);
  const { mockAssessmentQuestions } = getCopy(locale);
  logRequest('GET', `/api/courses/${id}/assessment`);

  logResponse('GET', `/api/courses/${id}/assessment`, 200, Date.now() - start);
  return successResponse(
    mockAssessmentQuestions,
    locale === 'es'
      ? 'Preguntas de evaluación obtenidas correctamente'
      : 'Assessment questions fetched successfully'
  );
}
