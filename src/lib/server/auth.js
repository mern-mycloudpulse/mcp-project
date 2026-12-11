import { createHmac, timingSafeEqual } from 'node:crypto';

export const sessionCookie = 'cpadmin_session';

function sign(payload) {
  return createHmac('sha256', process.env.ADMIN_SESSION_SECRET).update(payload).digest('base64url');
}

export function createToken(email, seconds) {
  const payload = Buffer.from(JSON.stringify({ email, expires: Date.now() + seconds * 1000 })).toString('base64url');
  return payload + '.' + sign(payload);
}

/** Returns the signed-in admin email, or null. */
export function getAdmin(request) {
  const [payload, mac] = (request.cookies.get(sessionCookie)?.value || '').split('.');
  if (!payload || !mac) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(mac);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const session = JSON.parse(Buffer.from(payload, 'base64url').toString());
  return session.expires > Date.now() ? session.email : null;
}
