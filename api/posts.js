import { getAuthConfig, verifySessionCookie } from './_lib/auth.js';
import { fetchPostsFromGitHub, savePostsToGitHub } from './_lib/github.js';

export default async function handler(req, res) {
  const config = getAuthConfig();
  const token = process.env.GITHUB_TOKEN || '';
  const isAdmin = verifySessionCookie(req);

  if (req.method === 'GET') {
    if (!config.hasGitHub) {
      return res.status(200).json({ posts: [], mode: 'unconfigured' });
    }

    try {
      const { posts } = await fetchPostsFromGitHub(token);
      const visiblePosts = isAdmin
        ? posts
        : posts.filter((post) => post.status === 'published');

      visiblePosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
      return res.status(200).json({ posts: visiblePosts, mode: 'vercel-github' });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to load posts' });
    }
  }

  if (!isAdmin) {
    return res.status(401).json({ error: 'Unauthorized. Please sign in as admin.' });
  }

  if (!config.hasGitHub) {
    return res.status(503).json({
      error: 'GITHUB_TOKEN is not configured in Vercel Environment Variables.',
    });
  }

  try {
    const { posts, sha } = await fetchPostsFromGitHub(token);

    if (req.method === 'POST') {
      const post = req.body;
      if (!post || !post.title || !post.content) {
        return res.status(400).json({ error: 'Title and content are required.' });
      }
      const nextPosts = [post, ...posts.filter((p) => p.id !== post.id)];
      await savePostsToGitHub(token, nextPosts, sha, `cms: publish "${post.title}"`);
      return res.status(201).json({ post, posts: nextPosts });
    }

    if (req.method === 'PUT') {
      const updated = req.body;
      if (!updated || !updated.id) {
        return res.status(400).json({ error: 'Post ID is required.' });
      }
      const nextPosts = posts.map((p) => (p.id === updated.id ? updated : p));
      await savePostsToGitHub(token, nextPosts, sha, `cms: update "${updated.title}"`);
      return res.status(200).json({ post: updated, posts: nextPosts });
    }

    if (req.method === 'DELETE') {
      const id = req.query?.id || req.body?.id;
      if (!id) {
        return res.status(400).json({ error: 'Post ID is required.' });
      }
      const target = posts.find((p) => p.id === id);
      const nextPosts = posts.filter((p) => p.id !== id);
      await savePostsToGitHub(
        token,
        nextPosts,
        sha,
        `cms: delete "${target?.title || id}"`
      );
      return res.status(200).json({ deletedId: id, posts: nextPosts });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to update posts' });
  }
}
