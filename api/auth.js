import {
  getAuthConfig,
  safeEqual,
  signSessionToken,
  verifySessionCookie,
  buildSessionCookie,
} from './_lib/auth.js';

export default async function handler(req, res) {
  const config = getAuthConfig();

  if (req.method === 'GET') {
    const authenticated = verifySessionCookie(req);
    return res.status(200).json({
      authenticated,
      mode: config.configured ? 'vercel-github' : 'unconfigured',
      hasPassword: config.hasPassword,
      hasGitHub: config.hasGitHub,
    });
  }

  if (req.method === 'POST') {
    if (!config.hasPassword) {
      return res.status(503).json({
        error: 'ADMIN_PASSWORD is not configured in Vercel Environment Variables.',
        mode: 'unconfigured',
      });
    }

    const { email, password } = req.body || {};
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!normalizedEmail || !safeEqual(normalizedEmail, config.adminEmail) || !password || !safeEqual(password, config.adminPassword)) {
      return res.status(401).json({ error: 'Incorrect admin email or password.' });
    }

    const token = signSessionToken(config.secret);
    res.setHeader('Set-Cookie', buildSessionCookie(token));
    return res.status(200).json({
      authenticated: true,
      mode: config.configured ? 'vercel-github' : 'unconfigured',
    });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', buildSessionCookie('', 0));
    return res.status(200).json({ authenticated: false });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
