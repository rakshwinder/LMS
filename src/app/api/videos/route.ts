import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import { successResponse, badRequestResponse, handleApiError } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import VideoModel from '@/models/Video';

// ─── GET /api/videos?courseId=xxx — Fetch videos (optionally filter by courseId) ─

export async function GET(req: NextRequest) {
  const start = Date.now();
  logRequest('GET', '/api/videos');

  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get('courseId');

    // Build query filter
    const filter: Record<string, string> = {};
    if (courseId) {
      filter.courseId = courseId;
    }

    const videos = await VideoModel.find(filter).sort({ order: 1 }).lean();

    const normalized = videos.map(({ _id, ...rest }) => ({
      id: _id.toString(),
      ...rest,
    }));

    logResponse('GET', '/api/videos', 200, Date.now() - start);
    return successResponse(normalized, 'Videos fetched successfully');
  } catch (error) {
    return handleApiError(error, 'GET /api/videos');
  }
}
