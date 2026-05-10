import { NextResponse } from 'next/server';
import { deleteSession } from '@/app/lib/session';

export async function POST() {
  await deleteSession();
  return NextResponse.json(
    { success: true, message: 'Logged out successfully' },
    { status: 200 }
  );
}
