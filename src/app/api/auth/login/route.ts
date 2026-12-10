import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, SESSION_MAX_AGE, createSessionToken, verifyCredentials } from '@/lib/auth';

export async function POST(request: NextRequest) {
  let email = '';
  let password = '';
  try {
    const body = await request.json();
    email = String(body.email || '');
    password = String(body.password || '');
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }

  if (!email || !password) {
    return NextResponse.json(
      { success: false, error: 'Username and password are required.' },
      { status: 400 }
    );
  }

  if (!verifyCredentials(email, password)) {
    // Slow down brute-force attempts
    await new Promise((resolve) => setTimeout(resolve, 800));
    return NextResponse.json(
      { success: false, error: 'Invalid username or password.' },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ success: true, email: process.env.ADMIN_EMAIL });
  response.cookies.set(SESSION_COOKIE, await createSessionToken(process.env.ADMIN_EMAIL!), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
