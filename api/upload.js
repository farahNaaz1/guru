import { getAuthConfig, verifySessionCookie } from './_lib/auth.js';
import { uploadFileToGitHub } from './_lib/github.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!verifySessionCookie(req)) {
    return res.status(401).json({ error: 'Unauthorized. Please sign in as admin.' });
  }

  const config = getAuthConfig();
  if (!config.hasGitHub) {
    return res.status(503).json({
      error: 'GITHUB_TOKEN is not configured in Vercel Environment Variables.',
    });
  }

  try {
    const { filename, contentBase64 } = req.body || {};
    if (!filename || !contentBase64) {
      return res.status(400).json({ error: 'Missing filename or image data.' });
    }

    const cleanName = String(filename)
      .toLowerCase()
      .replace(/[^a-z0-9.\-_]/g, '-')
      .replace(/-+/g, '-');
    const safeName = `${Date.now()}-${cleanName}`;
    const repoPath = `public/uploads/${safeName}`;

    // Strip optional data URL prefix if sent
    const rawBase64 = String(contentBase64).replace(/^data:[^;]+;base64,/, '');

    const rawUrl = await uploadFileToGitHub(
      process.env.GITHUB_TOKEN,
      repoPath,
      rawBase64,
      `cms: upload image ${safeName}`
    );

    return res.status(201).json({ url: rawUrl, path: `/uploads/${safeName}` });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Image upload failed' });
  }
}
