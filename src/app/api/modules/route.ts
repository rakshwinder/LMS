import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import { successResponse, handleApiError } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import ModuleModel from '@/models/Module';

// ─── GET /api/modules?courseId=xxx — Fetch modules (optionally filter by courseId) ─

export async function GET(req: NextRequest) {
  const start = Date.now();
  logRequest('GET', '/api/modules');

  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get('courseId');

    const filter: Record<string, string> = {};
    if (courseId) {
      filter.courseId = courseId;
    }

    const modules = await ModuleModel.find(filter).sort({ order: 1 }).lean();

    const normalized = modules.map(({ _id, ...rest }) => ({
      id: _id.toString(),
      ...rest,
    }));

    logResponse('GET', '/api/modules', 200, Date.now() - start);
    return successResponse(normalized, 'Modules fetched successfully');
  } catch (error) {
    return handleApiError(error, 'GET /api/modules');
  }
}
