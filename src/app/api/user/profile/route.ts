import { getSession, getUser } from '@/app/lib/dal';
import {
  successResponse,
  unauthorizedResponse,
  notFoundResponse,
  handleApiError,
} from '@/utils/apiResponse';

export async function GET() {
  try {
    const session = await getSession();

    if (!session?.userId) {
      return unauthorizedResponse('Authentication required');
    }

    const user = await getUser();
    if (!user) {
      return notFoundResponse('User not found');
    }

    return successResponse(user);
  } catch (error) {
    return handleApiError(error, 'GET /api/user/profile');
  }
}
