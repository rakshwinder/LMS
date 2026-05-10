import { NextRequest, NextResponse } from 'next/server';
import { SignupFormSchema } from '@/app/lib/definitions';
import { createSession } from '@/app/lib/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedFields = SignupFormSchema.safeParse({
      name: body?.name,
      email: body?.email,
      password: body?.password,
      confirmPassword: body?.confirmPassword,
      role: body?.role,
    });

    if (!validatedFields.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid signup data',
          errors: validatedFields.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const user = {
      id: '123456',
      name: validatedFields.data.name,
      email: validatedFields.data.email,
      role: validatedFields.data.role ?? 'physician',
    };

    await createSession(user.id);

    return NextResponse.json(
      {
        success: true,
        message: 'Signup successful (mock)',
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
