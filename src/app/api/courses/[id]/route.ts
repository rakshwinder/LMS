import { NextRequest } from 'next/server';
import { successResponse, notFoundResponse } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import { getCopy } from '@/content/copy';
import { getLocaleFromRequest } from '@/i18n/server';

// Fallback for unknown IDs — use course-1 data with substituted id
function getCourse(id: string, locale: string): object | null {
  const { mockCourseDetails } = getCopy(locale);

  return mockCourseDetails[id] ?? null;
}

// ─── GET /api/courses/[id] ─────────────────────────────────────────────────

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const start = Date.now();
  const locale = getLocaleFromRequest(req);
  logRequest('GET', `/api/courses/${id}`);

  const course = getCourse(id, locale);
  if (!course) {
    return notFoundResponse(
      locale === 'es' ? 'Curso no encontrado' : 'Course not found'
    );
  }

  logResponse('GET', `/api/courses/${id}`, 200, Date.now() - start);
  return successResponse(
    course,
    locale === 'es' ? 'Curso obtenido correctamente' : 'Course fetched successfully'
  );
}
