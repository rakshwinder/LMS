import { NextRequest, NextResponse } from 'next/server';
import { LoginFormSchema } from '@/app/lib/definitions';
import { createSession } from '@/app/lib/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedFields = LoginFormSchema.safeParse({
      email: body?.email,
      password: body?.password,
    });

    if (!validatedFields.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid login data',
          errors: validatedFields.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const user = {
      id: '123456',
      name: 'Test User',
      email: validatedFields.data.email,
      role: 'user',
    };

    await createSession(user.id);

    return NextResponse.json(
      {
        success: true,
        message: 'Login successful (mock)',
        data: { user },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
