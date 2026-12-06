import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'wedding_admin_session';

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'dev-royal-wedding-session-secret-key-2027';
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'royal-wedding-admin';
}

function signPayload(payload: string): string {
  return crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('hex');
}

export function createAdminSessionToken(): string {
  const issuedAt = Date.now().toString();
  const sig = signPayload(issuedAt);
  return `${issuedAt}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [issuedAt, sig] = parts;
  if (!issuedAt || !sig) return false;

  const expected = signPayload(issuedAt);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  const ageMs = Date.now() - Number(issuedAt);
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  return Number.isFinite(ageMs) && ageMs >= 0 && ageMs < sevenDaysMs;
}

export function isAdminAuthenticated(): boolean {
  const cookieStore = cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
