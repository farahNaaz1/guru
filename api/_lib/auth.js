import crypto from 'node:crypto';

const COOKIE_NAME = 'gbp_admin_session';

export function getAuthConfig() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'guru200773@gmail.com').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.AUTH_SECRET || adminPassword;
  const githubToken = process.env.GITHUB_TOKEN || '';
  return {
    configured: Boolean(adminPassword && githubToken),
    hasPassword: Boolean(adminPassword),
    hasGitHub: Boolean(githubToken),
    adminEmail,
    adminPassword,
    secret,
  };
}

export function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function signSessionToken(secret) {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionCookie(req) {
  const { secret, hasPassword } = getAuthConfig();
  if (!hasPassword || !secret) return false;

  const cookieHeader = req.headers?.cookie || '';
  const match = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));

  if (!match) return false;
  const token = decodeURIComponent(match.slice(COOKIE_NAME.length + 1));
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function buildSessionCookie(token, maxAgeSeconds = 604800) {
  const secure = process.env.NODE_ENV === 'production' ? 'Secure; ' : '';
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; ${secure}SameSite=Lax; Path=/; Max-Age=${maxAgeSeconds}`;
}
