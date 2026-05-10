import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { decrypt, SESSION_COOKIE_NAME } from "@/app/lib/session";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (!sessionCookie) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    const payload = await decrypt(sessionCookie);

    if (!payload) {
      return NextResponse.json(
        { success: false, message: "Invalid or expired session" },
        { status: 401 }
      );
    }

    const user = {
      id: payload.userId,
      name: payload.name ?? "LMS User",
      email: payload.email ?? "user@lms.com",
      role: payload.role ?? "user",
      created_at: payload.created_at ?? new Date().toISOString(),
    };

    return NextResponse.json({ success: true, data: user }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
