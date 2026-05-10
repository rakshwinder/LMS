import { NextRequest } from 'next/server';
import { successResponse, handleApiError } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import { getCopy } from '@/content/copy';
import { getLocaleFromRequest } from '@/i18n/server';

export async function GET(request: NextRequest) {
  const start = Date.now();
  const locale = getLocaleFromRequest(request);
  const { mockResources } = getCopy(locale);
  logRequest('GET', '/api/resources');

  try {
    // const resources = await ResourceModel
    //   .find({})
    //   .sort({ category: 1, title: 1 })
    //   .lean();

    // const normalized = resources.map(({ _id, ...rest }) => ({
    //   id: String(_id),
    //   ...rest,
    // }));
    logResponse('GET', '/api/resources', 200, Date.now() - start);
    return successResponse(
      mockResources,
      locale === 'es'
        ? 'Recursos obtenidos correctamente'
        : 'Resources fetched successfully'
    );
  } catch (error) {
    return handleApiError(error, 'GET /api/resources');
  }
}
