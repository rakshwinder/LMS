import { NextResponse } from 'next/server';
import { ApiResponse } from '@/types';
import { logError } from './logger';

// ─── Response Builders ──────────────────────────────────────────────────────────

export function successResponse<T>(data: T, message = 'Success', status = 200): NextResponse<ApiResponse<T>> {
  return NextResponse.json({ success: true, message, data }, { status });
}

export function createdResponse<T>(data: T, message = 'Created successfully'): NextResponse<ApiResponse<T>> {
  return NextResponse.json({ success: true, message, data }, { status: 201 });
}

export function errorResponse(
  message: string,
  status = 500,
  error?: unknown
): NextResponse<ApiResponse> {
  return NextResponse.json(
    {
      success: false,
      message,
      error: process.env.NODE_ENV === 'development' ? error : undefined,
    },
    { status }
  );
}

export function badRequestResponse(message: string, error?: unknown): NextResponse<ApiResponse> {
  return errorResponse(message, 400, error);
}

export function unauthorizedResponse(message = 'Unauthorized'): NextResponse<ApiResponse> {
  return errorResponse(message, 401);
}

export function notFoundResponse(message = 'Not found'): NextResponse<ApiResponse> {
  return errorResponse(message, 404);
}

// ─── Centralized Error Handler ──────────────────────────────────────────────────

export function handleApiError(error: unknown, context?: string): NextResponse<ApiResponse> {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred';

  logError(`API Error${context ? ` [${context}]` : ''}`, error, { context });

  if (error instanceof Error) {
    // MongoDB validation error
    if (error.name === 'ValidationError') {
      return badRequestResponse('Validation failed', message);
    }

    // MongoDB duplicate key error
    if ('code' in error && error.code === 11000) {
      return errorResponse('A record with this information already exists', 409);
    }
  }

  return errorResponse('An unexpected error occurred. Please try again.', 500);
}
