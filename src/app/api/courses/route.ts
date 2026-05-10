import { NextRequest } from 'next/server';
import { successResponse } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import { getCopy } from '@/content/copy';
import { getLocaleFromRequest } from '@/i18n/server';

// ─── GET /api/courses — Return hardcoded courses ─────────────────────────────

export async function GET(request: NextRequest) {
  const start = Date.now();
  const locale = getLocaleFromRequest(request);
  const { mockCourses } = getCopy(locale);
  logRequest('GET', '/api/courses');

  logResponse('GET', '/api/courses', 200, Date.now() - start);
  return successResponse(
    mockCourses,
    locale === 'es' ? 'Cursos obtenidos correctamente' : 'Courses fetched successfully'
  );
}
