import { compare } from 'bcryptjs';
import { NextResponse } from 'next/server';
import { createToken, sessionCookie } from '@/lib/server/auth';
import { db, errorResponse } from '@/lib/server/db';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/api/admin',
};

export async function POST(request) {
  try {
    const { email, password, remember } = await request.json();
    const [rows] = await db().execute(
      `SELECT user_email, user_password FROM cpb_admin_users
       WHERE user_email = ? AND status = 'active' AND is_deleted = 0 LIMIT 1`,
      [String(email || '').trim()],
    );
    const admin = rows[0];
    if (!admin || !(await compare(String(password || ''), admin.user_password))) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const seconds = remember ? 7 * 86400 : 8 * 3600;
    const response = NextResponse.json({ email: admin.user_email });
    response.cookies.set(sessionCookie, createToken(admin.user_email, seconds), {
      ...cookieOptions, maxAge: remember ? seconds : undefined,
    });
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}

export function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, '', { ...cookieOptions, maxAge: 0 });
  return response;
}
